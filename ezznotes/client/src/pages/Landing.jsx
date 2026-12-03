import { Link } from 'react-router-dom';
import { PenLine, Search, Tag, Star, Archive, Moon, Pin } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  [PenLine, 'Distraction-free editor', 'Write with bold, italic, underline and lists. Autosave keeps every word.'],
  [Search, 'Instant search', 'Find any note by title or content as you type.'],
  [Tag, 'Colored categories', 'Start with six categories or create your own.'],
  [Star, 'Pins and favorites', 'Keep the notes you need most at the top.'],
  [Archive, 'Archive', 'Clear your list without losing anything.'],
  [Moon, 'Dark mode', 'A charcoal theme that stays easy on the eyes.'],
];

export default function Landing() {
  const { user } = useAuth();
  const go = user ? '/app' : '/register';
  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-bg/90 backdrop-blur dark:border-slate-800 dark:bg-night/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <nav className="flex items-center gap-5 text-sm font-medium">
            <a href="#home" className="hidden hover:text-accent sm:block">Home</a>
            <a href="#features" className="hidden hover:text-accent sm:block">Features</a>
            <a href="#about" className="hidden hover:text-accent sm:block">About</a>
            <Link to={user ? '/app' : '/login'} className="btn-ghost !py-2">{user ? 'Open app' : 'Login'}</Link>
          </nav>
        </div>
      </header>

      <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="text-sm font-semibold text-accent">Capture. Organize. Remember.</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Your thoughts deserve a better space.</h1>
          <p className="mt-5 max-w-md text-lg text-slate-500 dark:text-slate-400">Ezznotes is a calm place to write, sort and find your notes, from class lectures to project ideas.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={go} className="btn-primary">Get Started</Link>
            <a href="#features" className="btn-ghost">Explore Features</a>
          </div>
        </div>
        {/* Dashboard preview */}
        <div className="card overflow-hidden p-0" aria-hidden="true">
          <div className="flex">
            <div className="hidden w-32 space-y-2 border-r border-slate-100 p-4 dark:border-slate-700 sm:block">
              {[70, 50, 60, 45].map((w, i) => <div key={i} className={`h-2.5 rounded ${i === 0 ? 'bg-accent' : 'bg-slate-200 dark:bg-slate-700'}`} style={{ width: `${w}%` }} />)}
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 p-4">
              {[['Lecture notes', '#10B981', true], ['App ideas', '#EC4899'], ['API design', '#4776E6'], ['Reading list', '#F59E0B']].map(([t, c, pin]) => (
                <div key={t} className="rounded-xl border border-slate-100 p-3 dark:border-slate-700" style={pin ? { background: '#FFF3C4', color: '#1E293B' } : undefined}>
                  <div className="flex items-center justify-between text-sm font-bold">{t}{pin && <Pin size={12} />}</div>
                  <div className="mt-2 h-1.5 rounded bg-slate-200/80" /><div className="mt-1.5 h-1.5 w-2/3 rounded bg-slate-200/80" />
                  <span className="mt-3 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: c + '22', color: c }}>tag</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-extrabold">Everything you need to keep track of your thinking</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d]) => (
            <div key={t} className="card p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={20} /></span>
              <h3 className="mt-4 font-bold">{t}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h2 className="text-2xl font-extrabold">About Ezznotes</h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">Ezznotes is a personal knowledge space built for students, developers and anyone who thinks in notes. Your notes are private to your account and stored in your own database.</p>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-muted dark:border-slate-800">
        © {new Date().getFullYear()} Ezznotes · Capture. Organize. Remember.
      </footer>
    </div>
  );
}
