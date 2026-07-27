import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-neon-pink text-8xl font-display font-bold">404</h1>
        <h2 className="mt-2 text-2xl font-display uppercase tracking-wider">Wanted Level: Missing</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This location isn't on the map. Head back to safe territory.
        </p>
        <Link href="/" className="btn-neon mt-6 inline-flex rounded-md px-5 py-2.5 text-sm">
          Go home
        </Link>
      </div>
    </div>
  );
}
