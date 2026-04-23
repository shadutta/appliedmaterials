export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[70vh] max-w-3xl place-items-center px-6">
      <div className="text-center">
        <div className="text-sm font-semibold text-ink/60">404</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 text-sm text-ink/65">
          This demo is a single-page experience. Use the nav to explore.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to home
        </a>
      </div>
    </main>
  );
}

