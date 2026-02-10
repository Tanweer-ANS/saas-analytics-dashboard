import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { fetchRevenue } from "../api/revenue.api";
import { transformRevenueData } from "../utils/revenueTransform";

const Revenue = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRevenue()
      .then((carts) => {
        const transformed = transformRevenueData(carts);
        setData(transformed);
      })
      .catch(() => setError("Failed to load revenue data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading revenue...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const mrr = data[data.length - 1]?.revenue || 0;
  const arr = mrr * 12;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Revenue Analytics</h2>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Kpi title="MRR" value={`₹${mrr.toLocaleString()}`} />
        <Kpi title="ARR" value={`₹${arr.toLocaleString()}`} />
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Revenue;

const Kpi = ({ title, value }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
    <p className="text-gray-500 dark:text-gray-400">{title}</p>
    <h3 className="text-2xl font-bold mt-2">{value}</h3>
  </div>
);
