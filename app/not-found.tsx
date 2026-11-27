import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-500">
        404 • SPATIAL SECTOR NOT FOUND
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
        Coordinates Outside Campus Bounds
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
        The requested route does not exist in Yarmouk Spatial OS. Return to the main campus command deck.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-emerald-500 px-6 py-3 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
      >
        Return to Home
      </Link>
    </div>
  );
}
