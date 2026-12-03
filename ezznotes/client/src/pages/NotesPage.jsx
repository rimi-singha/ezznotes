import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import useNotes from '../components/useNotes.js';
import NoteCard from '../components/NoteCard.jsx';
import { EmptyState, Spinner } from '../components/Ui.jsx';

const TITLES = { all: 'All Notes', favorites: 'Favorites', recent: 'Recent Notes', archived: 'Archived Notes', pinned: 'Pinned Notes' };

export default function NotesPage() {
  const { view = 'all', name } = useParams(); // name is set on /category/:name routes
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('updated');
  const [pinnedOnly, setPinnedOnly] = useState(false);

  const apiView = view === 'recent' ? 'all' : pinnedOnly && view === 'all' ? 'pinned' : view;
  const { notes, categories, loading, error, reload } = useNotes({
    q, view: name ? 'all' : apiView, category: name || category, sort: view === 'recent' ? 'updated' : sort,
  });
  const list = view === 'recent' ? notes.slice(0, 12) : notes;
  const title = name ? name : TITLES[view] || 'Notes';

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        <button className="btn-primary" onClick={() => navigate('/app/note/new')}><Plus size={18} /> New note</button>
      </header>

      <div className="mt-6 flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search size={18} className="absolute left-3.5 top-3 text-muted" />
          <input className="input pl-10" placeholder="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        {!name && (
          <select className="input w-auto" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="">All categories</option>
            {categories.map((c) => <option key={c._id}>{c.name}</option>)}
          </select>
        )}
        {view !== 'recent' && (
          <select className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort notes">
            <option value="updated">Last updated</option>
            <option value="created">Date created</option>
          </select>
        )}
        {view === 'all' && !name && (
          <label className="btn-ghost cursor-pointer select-none">
            <input type="checkbox" checked={pinnedOnly} onChange={(e) => setPinnedOnly(e.target.checked)} /> Pinned only
          </label>
        )}
      </div>

      <div className="mt-8">
        {loading ? <Spinner /> : error ? <p className="text-red-500">{error}</p> : list.length === 0 ? (
          <EmptyState title={view === 'archived' ? 'Nothing archived' : 'No notes here yet'}
            text={view === 'archived' ? 'Archive notes you no longer need on your main list.' : 'Adjust your filters or create a new note.'}
            cta={view === 'archived' ? null : { to: '/app/note/new', label: 'Create New Note' }} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((n) => <NoteCard key={n._id} note={n} categories={categories} onChange={reload} />)}
          </div>
        )}
      </div>
    </>
  );
}
