export default function Loading() {
  return (
    <section className="section">
      <div className="container-shell stack" role="status">
        <p>Loading page…</p>
        <div className="card skeleton" aria-hidden />
      </div>
    </section>
  );
}
