import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../api.js';
import { useToast } from '../context/ToastContext.jsx';
import { Spinner } from '../components/Ui.jsx';

export default function Categories() {
  const toast = useToast();
  const [cats, setCats] = useState(null);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#4776E6');
  const load = () => api.getCategories().then((d) => setCats(d.categories)).catch((e) => toast(e.message, 'error'));
  useEffect(() => { load(); }, []); // eslint-disable-line

  const add = async (e) => {
    e.preventDefault();
    try { await api.createCategory({ name, color }); setName(''); toast('Category created'); load(); }
    catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (c) => {
    if (!window.confirm(`Delete category "${c.name}"? Notes keep their content but lose this label.`)) return;
    try { await api.deleteCategory(c._id); toast('Category deleted'); load(); }
    catch (err) { toast(err.message, 'error'); }
  };

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">Categories</h1>
      <form onSubmit={add} className="card mt-6 flex flex-wrap items-center gap-3 p-4">
        <input className="input min-w-[180px] flex-1" placeholder="New category name" maxLength={30} value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-10 w-12 cursor-pointer rounded-lg border-0 bg-transparent" aria-label="Category color" />
        <button className="btn-primary"><Plus size={16} /> Add category</button>
      </form>
      {!cats ? <Spinner /> : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c) => (
            <div key={c._id} className="card flex items-center gap-3 p-4">
              <span className="h-4 w-4 rounded-full" style={{ background: c.color }} />
              <Link to={`/app/category/${encodeURIComponent(c.name)}`} className="flex-1 font-semibold hover:text-accent">{c.name}</Link>
              <button className="icon-btn hover:!text-red-500" onClick={() => remove(c)} aria-label={`Delete ${c.name}`}><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
