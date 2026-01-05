import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Chart from "./components/Chart";
import "./styles.css";

const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Healthcare",
  "Other",
];

function App() {
  // Single app state
  const [state, setState] = useState({
    expenses: [],
    filterCategory: "All",
  });

  const handleAddExpense = (expense) => {
    setState((prev) => ({
      ...prev,
      expenses: [expense, ...prev.expenses],
    }));
  };

  const handleDeleteExpense = (id) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  const handleFilterChange = (e) => {
    setState((prev) => ({ ...prev, filterCategory: e.target.value }));
  };

  // Inline compute (no useMemo)
  const filteredExpenses =
    state.filterCategory === "All"
      ? state.expenses
      : state.expenses.filter((e) => e.category === state.filterCategory);

  const total = filteredExpenses.reduce(
    (sum, e) => sum + Number(e.amount || 0),
    0
  );

  const styles = {
    container: { maxWidth: "760px", margin: "40px auto", padding: "12px", color: "#222" },
    title: { margin: "0 0 12px" },
    row: { display: "flex", gap: "16px", alignItems: "flex-end", flexWrap: "wrap", margin: "12px 0" },
    totalBox: { border: "1px solid #ccc", borderRadius: "6px", padding: "10px 12px", background: "#fff", display: "flex", gap: "8px", alignItems: "baseline" },
    filterBox: { display: "flex", gap: "8px", alignItems: "center" },
    select: { padding: "8px 10px", border: "1px solid #ccc", borderRadius: "4px", background: "#fff" },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Expense Tracker</h1>

      <ExpenseForm categories={CATEGORIES} onAdd={handleAddExpense} />

      <div style={styles.row}>
        <div style={styles.totalBox}>
          <span>Total:</span>
          <strong>₹{total.toFixed(2)}</strong>
        </div>

        <div style={styles.filterBox}>
          <label>Filter by category</label>
          <select
            name="filterCategory"
            value={state.filterCategory}
            onChange={handleFilterChange}
            style={styles.select}
          >
            {["All", ...CATEGORIES].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ExpenseList expenses={filteredExpenses} onDelete={handleDeleteExpense} />
      <Chart expenses={filteredExpenses} />
    </div>
  );
}

export default App;
