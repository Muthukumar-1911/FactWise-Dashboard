import React from "react";
import "../CSS/employee.css";
import employees from "../data/employees.json";

const total = employees.employees.length;
const active = employees.employees.filter((e) => e.isActive).length;
const avgSalary = Math.round(
  employees.employees.reduce((sum, e) => sum + e.salary, 0) / total
);
const metrics = [
  { label: "Total Employees", value: total, icon: "👥", color: "#e0f7fa" },
  { label: "Avg Salary", value: avgSalary, icon: "💰 ", color: "#f0fff4" },
  { label: "Active", value: active, icon: "✅", color: "#fce4ec" },
];

const SummaryCard = () => {
  return (
    <div className="summary-card-container">
      {metrics.map((metric, index) => (

        <div
          key={index}
          className="metric-item"
          style={{ backgroundColor: metric.color }}
        >
          <div className="metric-label">{metric.label}</div>
          <div className="metric-value-icon">
            <span className="metric-value">{metric.value}</span>
            <span className="metric-icon">{metric.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCard;
