// components/AddTransactionModal.js
import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AddTransactionModal({ isOpen, onClose }) {
  const { addTransaction } = useApp();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: new Date().toISOString().slice(0, 10),
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.category) return;

    addTransaction({
      id: Date.now(),
      amount: Number(form.amount),
      category: form.category,
      type: form.type,
      date: form.date,
    });

    onClose(); // close modal
    setForm({
      amount: "",
      category: "",
      type: "expense",
      date: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <div className="modal-actions">
            <button type="submit">Add</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}