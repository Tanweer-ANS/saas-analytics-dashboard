import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const RevenueByPlanChart = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mt-8">
      <h3 className="font-semibold mb-4">Revenue by Plan</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} >
          <XAxis dataKey="plan" />
          <Tooltip />
          <Bar dataKey="revenue" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueByPlanChart;
