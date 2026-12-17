import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">This page is not in season</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist.</p>
      <Link href="/opportunities" className="mt-6 inline-flex rounded-xl bg-teal px-5 py-3 text-sm font-bold text-white hover:bg-sea-2">
        Browse opportunities
      </Link>
    </section>
  );
}
