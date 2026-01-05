import React from "react";

function ExpenseList({ expenses, onDelete }) {
  const styles = {
    card: { border: "1px solid #ccc", padding: "16px", margin: "16px 0", borderRadius: "6px", background: "#fff" },
    heading: { margin: "0 0 12px" },
    table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
    th: { textAlign: "left", padding: "10px", borderBottom: "1px solid #ddd", background: "#f9f9f9" },
    td: { padding: "10px", borderBottom: "1px solid #eee" },
    rowAlt: { background: "#fcfcfc" },
    deleteBtn: { padding: "6px 10px", background: "#e03434ff", color: "#f5f5f5ff", border: "1px solid #aaa", cursor: "pointer", borderRadius: "4px" },
  };

  const handleDelete = (id) => {
    onDelete(id);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses found for this filter.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Note</th>
              <th style={{ ...styles.th, width: "100px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e, idx) => (
              <tr key={e.id} style={idx % 2 === 0 ? styles.rowAlt : undefined}>
                <td style={styles.td}>₹{Number(e.amount).toFixed(2)}</td>
                <td style={styles.td}>{e.date}</td>
                <td style={styles.td}>{e.category}</td>
                <td style={styles.td}>{e.note}</td>
                <td style={styles.td}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(e.id)}
                    title="Delete"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;
