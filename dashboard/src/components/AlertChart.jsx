import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function AlertChart({ alerts }) {
  const data = {
    labels: ["High", "Medium", "Low", "Unknown"],
    datasets: [
      {
        label: "Alertas",
        data: [
          alerts.filter(a => a.severity === "high").length,
          alerts.filter(a => a.severity === "medium").length,
          alerts.filter(a => a.severity === "low").length,
          alerts.filter(a => a.severity === "unknown").length,
        ],
        backgroundColor: ["#ef4444", "#f97316", "#22c55e", "#64748b"],
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#94a3b8" } },
    },
    scales: {
      x: { ticks: { color: "#94a3b8" }, grid: { color: "#334155" } },
      y: { ticks: { color: "#94a3b8", stepSize: 1 }, grid: { color: "#334155" }, beginAtZero: true },
    },
  };

  return <Bar data={data} options={options} />;
}

export default AlertChart;
