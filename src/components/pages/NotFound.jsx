import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center section-padding" role="main">
      <div className="text-center">
        <h1 className="font-display font-bold text-[72px] text-[var(--text-primary)] mb-4">404</h1>
        <p className="text-[var(--text-secondary)] text-[18px] mb-8">Page not found</p>
        <Link
          to="/"
          className="btn-primary"
        >
          Back to home
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </main>
  );
}
