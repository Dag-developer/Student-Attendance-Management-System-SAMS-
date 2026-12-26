import { TrendingUp } from "lucide-react";

function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <div className="stat-card">
      <div className="stat-card-content">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{change}</span>
      </div>

      <div className="stat-card-icon" style={{ background: color }}>
        {Icon ? <Icon size={24} /> : <TrendingUp size={24} />}
      </div>
    </div>
  );
}

export default StatCard;
