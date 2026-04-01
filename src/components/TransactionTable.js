// components/TransactionTable.js
import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TransactionTable() {
  const { transactions, role, addTransaction, filter, setFilter } = useApp();
  const [search, setSearch] = useState("");

  const filtered = transactions.filter(t =>
    (filter === "all" || t.type === filter) &&
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="table-container">
      <div className="table-header">
        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {role === "admin" && (
          <button onClick={() =>
            addTransaction({
              id: Date.now(),
              date: new Date().toISOString().slice(0,10),
              amount: 500,
              category: "New",
              type: "expense"
            })
          }>
            + Add
          </button>
        )}
      </div>

      <div className="table">
        {filtered.map(t => (
          <div className="row" key={t.id}>
            <span>{t.date}</span>
            <span>₹{t.amount}</span>
            <span>{t.category}</span>
            <span className={t.type}>{t.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}