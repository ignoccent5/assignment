// components/Summary.js
import React from "react";
import { useApp } from "../context/AppContext";

export default function Summary() {
  const { transactions } = useApp();

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const cards = [
    { title: "Balance", value: balance },
    { title: "Income", value: income },
    { title: "Expenses", value: expense },
  ];

  return (
    <div className="summary-grid">
      {cards.map((c, i) => (
        <div className="card dynamic" key={i}>
          <p>{c.title}</p>
          <h2>₹{c.value}</h2>
        </div>
      ))}
    </div>
  );
}