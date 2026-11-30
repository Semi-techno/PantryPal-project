/**
 * recipeHistory.js
 *
 * Persistence for the "Recipes" history view.
 * - Local storage for instant loading & offline capability.
 * - Supabase PostgreSQL cloud sync with Row Level Security (RLS) when user is logged in.
 */

import { supabase, isSupabaseConfigured } from './supabaseClient.js';

const STORAGE_KEY = 'pantrypal.recipeHistory.v1';
const MAX_ENTRIES = 100; // cap so the log can't grow unbounded

function safeStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Read the local history, newest first. Never throws. */
export function loadHistory() {
  const store = safeStorage();
  if (!store) return [];
  try {
    const raw = store.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Overwrite the stored local history. Never throws. */
function writeHistory(entries) {
  const store = safeStorage();
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  } catch {
    /* ignore quota / serialization errors */
  }
}

let counter = 0;
function makeId() {
  counter += 1;
  return `rh_${Date.now()}_${counter}`;
}

/**
 * Fetch recipes directly from Supabase for the authenticated user.
 * Syncs the local cache with cloud data.
 */
export async function fetchSupabaseHistory() {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return null;

    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(MAX_ENTRIES);

    if (error) {
      console.warn('Supabase fetch recipes error:', error.message);
      return null;
    }

    if (!data) return null;

    const formatted = data.map((row) => ({
      id: row.id,
      savedAt: row.saved_at || (row.created_at ? new Date(row.created_at).getTime() : Date.now()),
      model: row.model || '',
      notes: row.notes || '',
      recipe: row.recipe || {},
    }));

    writeHistory(formatted);
    return formatted;
  } catch (err) {
    console.warn('Failed to fetch recipes from Supabase:', err);
    return null;
  }
}

/**
 * Append a batch of freshly generated recipes to the history.
 * Writes to local storage immediately and syncs to Supabase.
 *
 * @param {Array} recipes            the recipes array from generateRecipes()
 * @param {object} [meta]
 * @param {string} [meta.model]      model id that produced them
 * @param {string} [meta.notes]      user preference text
 * @returns {Promise<Array>} the updated history (newest first)
 */
export async function addRecipesToHistory(recipes, meta = {}) {
  if (!Array.isArray(recipes) || recipes.length === 0) return loadHistory();
  const savedAt = Date.now();
  const newEntries = recipes.map((recipe) => ({
    id: makeId(),
    savedAt,
    model: meta.model ?? '',
    notes: meta.notes ?? '',
    recipe,
  }));
  const next = [...newEntries, ...loadHistory()].slice(0, MAX_ENTRIES);
  writeHistory(next);

  // Sync to Supabase in the cloud if user is signed in
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const rows = newEntries.map((e) => ({
          name: e.recipe?.name || 'Recipe',
          model: e.model,
          notes: e.notes,
          recipe: e.recipe,
          saved_at: e.savedAt,
        }));
        await supabase.from('recipes').insert(rows);
      }
    } catch (err) {
      console.warn('Failed to save recipes to Supabase:', err);
    }
  }

  return next;
}

/** Remove a single history entry by id. Returns the updated history. */
export async function removeHistoryEntry(id) {
  const next = loadHistory().filter((e) => e.id !== id);
  writeHistory(next);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await supabase.from('recipes').delete().eq('id', id);
      }
    } catch (err) {
      console.warn('Failed to delete recipe from Supabase:', err);
    }
  }

  return next;
}

/** Wipe the entire history. */
export async function clearHistory() {
  writeHistory([]);

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await supabase.from('recipes').delete().not('id', 'is', null);
      }
    } catch (err) {
      console.warn('Failed to clear recipes from Supabase:', err);
    }
  }

  return [];
}

/**
 * Human-friendly relative timestamp, e.g. "just now", "5 min ago", "2 days ago".
 * Falls back to a locale date string for anything older than a week.
 */
export function formatSavedAt(ms) {
  const diff = Date.now() - Number(ms || 0);
  if (!Number.isFinite(diff) || diff < 0) return '';
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return 'just now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? '' : 's'} ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} day${day === 1 ? '' : 's'} ago`;
  try {
    return new Date(ms).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return '';
  }
}
