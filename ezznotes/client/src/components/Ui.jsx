import { FileText, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Spinner = () => <div className="grid place-items-center py-16 text-muted"><Loader2 className="animate-spin" /></div>;

export function CategoryChip({ name, categories = [] }) {
  if (!name) return null;
  const color = categories.find((c) => c.name === name)?.color || '#94A3B8';
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: color + '22', color }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} /> {name}
    </span>
  );
}

export function EmptyState({ title, text, cta }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <svg width="96" height="80" viewBox="0 0 96 80" fill="none" aria-hidden="true">
        <rect x="18" y="14" width="60" height="58" rx="10" fill="#FFF3C4" />
        <rect x="26" y="6" width="60" height="58" rx="10" fill="#fff" stroke="#A5B4FC" strokeWidth="2" />
        <rect x="36" y="20" width="26" height="5" rx="2.5" fill="#4776E6" />
        <rect x="36" y="32" width="40" height="4" rx="2" fill="#CBD5E1" />
        <rect x="36" y="42" width="32" height="4" rx="2" fill="#CBD5E1" />
      </svg>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {cta && <Link to={cta.to} className="btn-primary mt-5">{cta.label}</Link>}
    </div>
  );
}

export const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
export const timeAgo = (d) => new Date(d).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
export { FileText };
