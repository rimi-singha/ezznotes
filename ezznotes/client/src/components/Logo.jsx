import { Link } from 'react-router-dom';
import { Orbit } from 'lucide-react';
export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-white"><Orbit size={18} /></span>
      Ezznotes
    </Link>
  );
}
