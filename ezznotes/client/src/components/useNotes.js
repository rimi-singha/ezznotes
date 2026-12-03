import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

// Loads notes + categories; re-fetches when params change. Search is debounced.
export default function useNotes(params) {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const key = JSON.stringify(params);

  const load = useCallback(async () => {
    try {
      const [n, c] = await Promise.all([api.getNotes(JSON.parse(key)), api.getCategories()]);
      setNotes(n.notes); setCategories(c.categories); setError('');
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, [key]);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);
  return { notes, categories, loading, error, reload: load };
}
