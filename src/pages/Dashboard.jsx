import { useEffect, useState } from "react";
import { fetchUsers } from "../api/users.api";
import { fetchRevenue } from "../api/revenue.api";
import { transformRevenueData } from "../utils/revenueTransform";

import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [usersRes, revenueRes] = await Promise.all([
          fetchUsers({ limit:50 }),
          fetchRevenue(),
        ]);

        setUsers(usersRes);
        setRevenue(transformRevenueData(revenueRes));
      } catch (error) {
        console.error("Dashboard API error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.age > 25).length; // simulated
  const churnRate = totalUsers
    ? (((totalUsers - activeUsers) / totalUsers) * 100).toFixed(1)
    : 0;

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Users" value={totalUsers} />
        <StatCard title="Active Users" value={activeUsers} />
        <StatCard title="Churn Rate" value={`${churnRate}%`} />
      </div>

      <RevenueChart data={revenue} />
    </>
  );
};

export default Dashboard;
