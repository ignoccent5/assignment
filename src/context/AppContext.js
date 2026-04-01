// context/AppContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import mockData from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 🔹 Transactions (persisted)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : mockData;
  });

  // 🔹 Role (viewer / admin)
  const [role, setRole] = useState("viewer");

  // 🔹 Filters & Search
  const [filterType, setFilterType] = useState("all"); // all | income | expense
  const [searchQuery, setSearchQuery] = useState("");

  // 🔹 Persist data
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // 🔹 Add Transaction
  const addTransaction = (tx) => {
    setTransactions((prev) => [...prev, tx]);
  };

  // 🔹 Delete Transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // 🔹 Update Transaction
  const updateTransaction = (updatedTx) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
  };

  // 🔹 Filtered + Searched Data (Derived State)
  const filteredTransactions = transactions.filter((t) => {
    const matchesType =
      filterType === "all" ? true : t.type === filterType;

    const matchesSearch = t.category
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesType && matchesSearch;
  });

  return (
    <AppContext.Provider
      value={{
        // state
        transactions,
        filteredTransactions,
        role,
        filterType,
        searchQuery,

        // setters
        setRole,
        setFilterType,
        setSearchQuery,

        // actions
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// 🔹 Custom Hook
export const useApp = () => useContext(AppContext);