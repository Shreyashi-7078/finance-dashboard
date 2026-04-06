import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import ChartSection from "./components/ChartSection";
import Insights from "./components/Insights";
import { transactions as initialData } from "./data/mockData";

function App() {
  // STATE: transactions
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  // STATE: role
  const [role, setRole] = useState("viewer");

  // SAVE to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        Finance Dashboard 💰
      </h1>

      {/* ROLE SWITCH */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        Select Role:
        <select onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* COMPONENTS */}
      <Dashboard transactions={transactions} />
      <Insights transactions={transactions} />
      <ChartSection transactions={transactions} />
      <Transactions
        transactions={transactions}
        setTransactions={setTransactions}
        role={role}
      />
    </div>
  );
}

export default App;
