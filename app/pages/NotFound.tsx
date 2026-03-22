import { Link } from "react-router";

export function NotFound() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 py-24 text-center">
      <h1 className="text-6xl mb-4">404</h1>
      <h2 className="text-3xl mb-6">Page Not Found</h2>
      <p className="text-lg text-muted-foreground mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block px-8 py-3 bg-foreground text-background rounded hover:opacity-90 transition-opacity"
      >
        Return to Home
      </Link>
    </main>
  );
}
