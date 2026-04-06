import { transactions } from "../data/mockData";

const Insights = () => {
  const categoryTotals = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const keys = Object.keys(categoryTotals);

  let highestCategory = "No data";

  if (keys.length > 0) {
    highestCategory = keys.reduce((a, b) =>
      categoryTotals[a] > categoryTotals[b] ? a : b
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Insights</h2>
      <p>Highest spending category: {highestCategory}</p>
    </div>
  );
};

export default Insights;