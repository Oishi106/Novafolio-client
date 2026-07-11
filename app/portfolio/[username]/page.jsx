export default function PortfolioProfilePage({ params }) {
  return (
    <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Portfolio profile</p>
      <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">{params.username}</h1>
      <p className="max-w-2xl text-base leading-7 text-neutral-600">
        Render public portfolio content for this username here.
      </p>
    </div>
  );
}
