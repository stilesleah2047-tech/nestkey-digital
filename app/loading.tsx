export default function Loading() {
  return (
    <section className="section">
      <div className="container loading-state" role="status">
        <span className="spinner" aria-hidden="true" />
        <span>Loading the next page…</span>
      </div>
    </section>
  );
}
