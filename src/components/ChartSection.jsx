import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const ChartSection = ({ transactions = [] }) => {
  const dataMap = {};

transactions.forEach((t) => {
  if (t.type === "expense") {
    dataMap[t.category] =
      (dataMap[t.category] || 0) + t.amount;
  }
});

const data = Object.keys(dataMap).map((key) => ({
  name: key,
  value: dataMap[key],
}));

  const COLORS = ["#e4d129", "#3e0fe6", "#6BCB77", "#d22929", "#c93fde"];

  return (
  <div style={{ padding: "20px", textAlign: "center" }}>
    <h2>Spending Breakdown </h2>

    {data.length === 0 ? (
      <p>No expense data</p>
    ) : (
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    )}
  </div>
);
      
};

export default ChartSection;