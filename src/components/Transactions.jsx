import { useState } from "react";
import { transactions } from "../data/mockData";

const Transactions = ({ role }) => {
  const [filter, setFilter] = useState("all");

  const filteredData =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Transactions</h2>

      {/* FILTER */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("income")}>Income</button>
        <button onClick={() => setFilter("expense")}>Expense</button>
      </div>

      {/* ADMIN BUTTON */}
      {role === "admin" && (
        <button style={{ marginBottom: "10px" }}>
          + Add Transaction
        </button>
      )}

      {/* LIST */}
      {filteredData.map((t) => (
        <div
          key={t.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            margin: "10px 0",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <span>{t.date}</span>
          <span>{t.category}</span>
          <span style={{ fontWeight: "bold" }}>₹{t.amount}</span>
          <span style={{ color: t.type === "income" ? "green" : "red" }}>
            {t.type}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Transactions;