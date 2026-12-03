import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import useNotes from '../components/useNotes.js';
import NoteCard from '../components/NoteCard.jsx';
import { EmptyState, Spinner } from '../components/Ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning!' : h < 18 ? 'Good afternoon!' : 'Good evening!';
};

export default function Dashboard() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notes, categories, loading, error, reload } = useNotes({ q });
  const pinned = notes.filter((n) => n.isPinned);
  const recent = notes.slice(0, 3);

  const Section = ({ title, items, link }) => items.length > 0 && (
    <section className="mt-10">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-lg font-bold">{title}</h2>
        {link && <Link to={link} className="text-sm font-medium text-accent">View all</Link>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((n) => <NoteCard key={n._id} note={n} categories={categories} onChange={reload} />)}
      </div>
    </section>
  );

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{greeting()}</h1>
          <p className="mt-1 text-muted">Let's organize your thoughts today, {user.name.split(' ')[0]}.</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/app/note/new')}><Plus size={18} /> Create New Note</button>
      </header>
      <div className="relative mt-6">
        <Search size={18} className="absolute left-3.5 top-3 text-muted" />
        <input className="input pl-10" placeholder="Search notes by title or content" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {loading ? <Spinner /> : error ? <p className="mt-8 text-red-500">{error}</p> : notes.length === 0 ? (
        <div className="mt-10">
          <EmptyState title={q ? 'No notes match your search' : 'Write your first note'}
            text={q ? 'Try a different word or clear the search.' : 'Notes you create show up here, grouped and searchable.'}
            cta={q ? null : { to: '/app/note/new', label: 'Create New Note' }} />
        </div>
      ) : (
        <>
          <Section title="Pinned Notes" items={pinned} />
          <Section title="Recently Edited" items={recent} />
          <Section title="All Notes" items={notes.slice(0, 9)} link="/app/notes/all" />
          <section className="mt-10">
            <h2 className="mb-4 text-lg font-bold">Categories</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((c) => (
                <Link key={c._id} to={`/app/category/${encodeURIComponent(c.name)}`} className="card flex items-center gap-3 px-4 py-3 transition hover:-translate-y-0.5">
                  <span className="h-3 w-3 rounded-full" style={{ background: c.color }} />
                  <span className="text-sm font-semibold">{c.name}</span>
                  <span className="text-xs text-muted">{notes.filter((n) => n.category === c.name).length}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
