import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Bold, Italic, Underline, List, ListOrdered, Pin, Star, Save, Check } from 'lucide-react';
import { api } from '../api.js';
import { useToast } from '../context/ToastContext.jsx';
import { Spinner, timeAgo } from '../components/Ui.jsx';

export default function Editor() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const toast = useToast();
  const bodyRef = useRef(null);
  const noteId = useRef(isNew ? null : id);
  const timer = useRef(null);
  const [loading, setLoading] = useState(!isNew);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ title: '', category: 'Personal', isPinned: false, isFavorite: false });
  const [status, setStatus] = useState('saved'); // saved | unsaved | saving
  const [updatedAt, setUpdatedAt] = useState(null);
  const metaRef = useRef(meta);
  metaRef.current = meta;

  useEffect(() => { api.getCategories().then((d) => setCategories(d.categories)).catch(() => {}); }, []);

  useEffect(() => {
    if (isNew) return;
    api.getNote(id).then(({ note }) => {
      const { title, category, isPinned, isFavorite } = note;
      setMeta({ title, category, isPinned, isFavorite });
      setUpdatedAt(note.updatedAt);
      setLoading(false);
      requestAnimationFrame(() => { if (bodyRef.current) bodyRef.current.innerHTML = note.content; });
    }).catch((e) => { toast(e.message, 'error'); navigate('/app'); });
  }, [id]); // eslint-disable-line

  const save = useCallback(async (silent = true) => {
    const body = { ...metaRef.current, title: metaRef.current.title.trim() || 'Untitled', content: bodyRef.current?.innerHTML || '' };
    setStatus('saving');
    try {
      const { note } = noteId.current ? await api.updateNote(noteId.current, body) : await api.createNote(body);
      if (!noteId.current) { noteId.current = note._id; window.history.replaceState(null, '', `/app/note/${note._id}`); }
      setUpdatedAt(note.updatedAt); setStatus('saved');
      if (!silent) toast('Note saved');
    } catch (e) { setStatus('unsaved'); toast(e.message, 'error'); }
  }, [toast]);

  // Autosave 1.2s after the last change
  const touch = () => { setStatus('unsaved'); clearTimeout(timer.current); timer.current = setTimeout(() => save(), 1200); };
  useEffect(() => () => clearTimeout(timer.current), []);

  const setField = (patch) => { setMeta((m) => ({ ...m, ...patch })); touch(); };
  const fmt = (cmd) => { bodyRef.current.focus(); document.execCommand(cmd); touch(); };

  if (loading) return <Spinner />;
  const Tool = ({ cmd, Icon, label }) => (
    <button type="button" className="icon-btn" title={label} aria-label={label} onMouseDown={(e) => e.preventDefault()} onClick={() => fmt(cmd)}><Icon size={17} /></button>
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back"><ArrowLeft size={18} /></button>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          {status === 'saved' ? <Check size={14} className="text-emerald-500" /> : null}
          {status === 'saving' ? 'Saving…' : status === 'unsaved' ? 'Unsaved changes' : 'Saved'}
          {updatedAt && ` · Last edited ${timeAgo(updatedAt)}`}
        </span>
        <div className="ml-auto flex items-center gap-1">
          <button className="icon-btn" title="Pin" onClick={() => setField({ isPinned: !meta.isPinned })}><Pin size={17} className={meta.isPinned ? 'text-accent' : ''} /></button>
          <button className="icon-btn" title="Favorite" onClick={() => setField({ isFavorite: !meta.isFavorite })}><Star size={17} className={meta.isFavorite ? 'fill-yellow-300 text-yellow-500' : ''} /></button>
          <button className="btn-primary !py-2" onClick={() => save(false)}><Save size={16} /> Save</button>
        </div>
      </div>

      <input className="w-full bg-transparent text-4xl font-extrabold tracking-tight outline-none placeholder:text-slate-300"
        placeholder="Untitled" maxLength={200} value={meta.title} onChange={(e) => setField({ title: e.target.value })} />

      <div className="my-4 flex flex-wrap items-center gap-1 border-y border-slate-200 py-2 dark:border-slate-700">
        <Tool cmd="bold" Icon={Bold} label="Bold" />
        <Tool cmd="italic" Icon={Italic} label="Italic" />
        <Tool cmd="underline" Icon={Underline} label="Underline" />
        <Tool cmd="insertUnorderedList" Icon={List} label="Bullet list" />
        <Tool cmd="insertOrderedList" Icon={ListOrdered} label="Numbered list" />
        <select className="input ml-auto w-auto !py-1.5" value={meta.category} onChange={(e) => setField({ category: e.target.value })} aria-label="Category">
          <option value="">No category</option>
          {categories.map((c) => <option key={c._id}>{c.name}</option>)}
        </select>
      </div>

      <div ref={bodyRef} className="editor" contentEditable suppressContentEditableWarning data-placeholder="Start writing…" onInput={touch} />
    </div>
  );
}
