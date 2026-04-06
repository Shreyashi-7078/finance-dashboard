import { transactions } from "../data/mockData";
import "./Dashboard.css";

const Dashboard = () => {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <div className="cards">
        <div className="card balance">
          <h3>Total Balance</h3>
          <p>₹{balance}</p>
        </div>

        <div className="card income">
          <h3>Income</h3>
          <p>₹{income}</p>
        </div>

        <div className="card expense">
          <h3>Expenses</h3>
          <p>₹{expense}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;