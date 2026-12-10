function StatCard({ icon, title, value, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-icon">{icon}</div>
      </div>

      <h2>{value}</h2>
      <p className="stat-title">{title}</p>
      <span className="stat-subtitle">{subtitle}</span>
    </div>
  );
}

export default StatCard;