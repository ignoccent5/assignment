// components/Dashboard.js
import React from "react";
import Header from "./Header";
import Summary from "./Summary";
import TransactionTable from "./TransactionTable";
import Insights from "./Insights";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Header />
      <Summary />
      <div className="main-grid">
        <TransactionTable />
        <Insights />
      </div>
    </div>
  );
}