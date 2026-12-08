import Logo from './Logo.jsx';

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="auth-layout text-white">
      <main className="auth-main">
        <div className="mx-auto w-full max-w-md"><Logo variant="light" /></div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-4xl font-normal leading-tight tracking-tight sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-3 text-slate-300">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-sm text-slate-400">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
