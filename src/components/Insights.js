// components/Insights.js
import React from "react";
import { useApp } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useApp();

  const expenses = transactions.filter(t => t.type === "expense");

  const total = {};
  expenses.forEach(t => {
    total[t.category] = (total[t.category] || 0) + t.amount;
  });

  const top = Object.entries(total).sort((a,b)=>b[1]-a[1])[0];

  return (
    <div className="insights">
      <h3>Insights</h3>
      {top ? (
        <p>💡 Highest spending: <b>{top[0]}</b> (₹{top[1]})</p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
}