export function ProductSkeleton() {
  return (
    <div className="card">
      <div className="placeholder rounded" style={{ height: 240 }} />
      <div className="card-body placeholder-glow">
        <h5 className="card-title placeholder col-9 rounded" />
        <span className="placeholder col-4 rounded" />
      </div>
    </div>
  );
}
