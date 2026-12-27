function StatCard({ icon: Icon, label, value, loading }) {
  return (
    <div className="stat-card glass card">
      <div className="icon-bubble">
        <Icon />
      </div>
      <div>
        <div className="value">{loading ? "…" : value}</div>
        <div className="label">{label}</div>
      </div>
    </div>
  );
}

export default StatCard;
