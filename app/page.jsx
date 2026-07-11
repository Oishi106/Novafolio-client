export default function Home() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-10rem)] w-full max-w-6xl flex-col justify-center px-6 py-20 sm:px-10 lg:px-12">
      <section className="max-w-2xl space-y-6">
        <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/80 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-neutral-600 shadow-sm backdrop-blur">
          NovaFolio
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
          Portfolio routes, auth groups, and dashboard structure are ready.
        </h1>
        <p className="max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
          Use the authenticated and dashboard route groups for app screens, and
          the portfolio route for public profile pages by username.
        </p>
      </section>
    </main>
  );
}
