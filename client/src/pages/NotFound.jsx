import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

import Logo from '../components/Logo.jsx';

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center workspace-shell bg-surface-base p-6">
      <div className="flex flex-col items-center text-center">
        <Logo variant="light" />
        <span className="mx-auto mt-8 grid h-14 w-14 place-items-center rounded-full bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30">
          <Compass className="h-7 w-7" />
        </span>
        <h1 className="mt-6 text-4xl font-normal tracking-tight text-white">404 — Page not found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-secondary">
            Home
          </Link>
          <Link to="/dashboard" className="btn-primary">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
