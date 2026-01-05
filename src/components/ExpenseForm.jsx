import React, { useState } from "react";

function ExpenseForm({ categories, onAdd }) {
  const [form, setForm] = useState({
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    note: "",
    category: categories?.[0] || "Food",
    error: "",
  });

  const styles = {
    card: { border: "1px solid #ccc", padding: "16px", margin: "16px 0", borderRadius: "6px", background: "#fff" },
    heading: { margin: "0 0 12px" },
    row: { display: "flex", gap: "16px", flexWrap: "wrap" },
    field: { display: "flex", flexDirection: "column", marginBottom: "12px", flex: 1, minWidth: "200px" },
    input: { padding: "10px", border: "1px solid #ccc", borderRadius: "4px", background: "#fff" },
    help: { fontSize: "12px", color: "#777" },
    button: { padding: "10px 14px", background: "#3188e4ff", color: "#fbfbfbff", border: "1px solid #aaa", borderRadius: "4px", cursor: "pointer" },
    errorBox: { marginTop: "6px", padding: "8px", border: "1px solid #d8a1a1", background: "#f6e8e8", color: "#8a3c3c", borderRadius: "4px", fontSize: "13px" },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      error: prev.error ? "" : prev.error, 
    }));
  };

  const handleAdd = (e) => {
    e.preventDefault();

    const amountNum = Number(form.amount);
    if (!amountNum || amountNum <= 0) {
      setForm((prev) => ({ ...prev, error: "Enter a positive amount." }));
      return;
    }
    if (!form.date) {
      setForm((prev) => ({ ...prev, error: "Date is required." }));
      return;
    }
    if (!form.category) {
      setForm((prev) => ({ ...prev, error: "Pick a category." }));
      return;
    }

    const newExpense = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      amount: amountNum,
      date: form.date,
      note: form.note.trim() || "(no note)",
      category: form.category,
    };

    onAdd(newExpense);

    setForm({
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      note: "",
      category: categories?.[0] || "Food",
      error: "",
    });
  };

  const amountInvalid = !form.amount || Number(form.amount) <= 0;
  const dateInvalid = !form.date;

  return (
    <form onSubmit={handleAdd} style={styles.card}>
      <h2 style={styles.heading}>Add Expense</h2>

      <div style={styles.row}>
        <div style={styles.field}>
          <label>Amount (₹)</label>
          <input type="number" name="amount" value={form.amount} onChange={handleChange}
            placeholder="e.g., 200" min="0" step="0.01" style={styles.input} required
          />
          {amountInvalid && <small style={styles.help}>Enter a positive amount</small>}
        </div>

        <div style={styles.field}>
          <label>Date</label>
          <input type="date"
            name="date" value={form.date} onChange={handleChange} style={styles.input} required
          />
          {dateInvalid && <small style={styles.help}>Date is required</small>}
        </div>

        <div style={styles.field}>
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}
            style={styles.input}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.field}>
        <label>Note</label>
        <input type="text" name="note" value={form.note} onChange={handleChange}
          placeholder="e.g., Lunch, Auto, Snacks"
          style={styles.input}
        />
        <small style={styles.help}>Optional</small>
      </div>

      {form.error ? <div style={styles.errorBox}>{form.error}</div> : null}

      <button type="submit" style={styles.button}>Add</button>
    </form>
  );
}

export default ExpenseForm;
