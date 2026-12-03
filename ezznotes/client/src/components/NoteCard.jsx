import { useNavigate } from 'react-router-dom';
import { Pin, Star, Archive, ArchiveRestore, Trash2 } from 'lucide-react';
import { api } from '../api.js';
import { useToast } from '../context/ToastContext.jsx';
import { CategoryChip, stripHtml, timeAgo } from './Ui.jsx';

export default function NoteCard({ note, categories, onChange }) {
  const navigate = useNavigate();
  const toast = useToast();

  const update = async (patch, msg) => {
    try { await api.updateNote(note._id, patch); toast(msg); onChange(); }
    catch (e) { toast(e.message, 'error'); }
  };
  const remove = async () => {
    if (!window.confirm(`Delete "${note.title}"? This can't be undone.`)) return;
    try { await api.deleteNote(note._id); toast('Note deleted'); onChange(); }
    catch (e) { toast(e.message, 'error'); }
  };
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <article onClick={() => navigate(`/app/note/${note._id}`)}
      className={`card group cursor-pointer p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${note.isPinned ? 'ring-1 ring-soft' : ''}`}
      style={note.isPinned ? { background: undefined } : undefined}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="line-clamp-2 font-bold">{note.title || 'Untitled'}</h3>
        {note.isPinned && <Pin size={15} className="mt-1 shrink-0 text-accent" />}
      </div>
      <p className="mt-2 line-clamp-3 text-sm text-slate-500 dark:text-slate-400">{stripHtml(note.content) || 'No content yet'}</p>
      <div className="mt-4 flex items-center justify-between">
        <CategoryChip name={note.category} categories={categories} />
        <span className="text-xs text-muted">{timeAgo(note.updatedAt)}</span>
      </div>
      <div className="mt-3 flex gap-1 border-t border-slate-100 pt-3 dark:border-slate-700">
        <button className="icon-btn" title={note.isPinned ? 'Unpin' : 'Pin'} onClick={stop(() => update({ isPinned: !note.isPinned }, note.isPinned ? 'Unpinned' : 'Pinned'))}>
          <Pin size={16} className={note.isPinned ? 'text-accent' : ''} /></button>
        <button className="icon-btn" title="Favorite" onClick={stop(() => update({ isFavorite: !note.isFavorite }, note.isFavorite ? 'Removed from favorites' : 'Added to favorites'))}>
          <Star size={16} className={note.isFavorite ? 'fill-yellow-300 text-yellow-500' : ''} /></button>
        <button className="icon-btn" title={note.isArchived ? 'Restore' : 'Archive'} onClick={stop(() => update({ isArchived: !note.isArchived }, note.isArchived ? 'Note restored' : 'Note archived'))}>
          {note.isArchived ? <ArchiveRestore size={16} /> : <Archive size={16} />}</button>
        <button className="icon-btn ml-auto hover:!text-red-500" title="Delete" onClick={stop(remove)}><Trash2 size={16} /></button>
      </div>
    </article>
  );
}
