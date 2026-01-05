import React, { useEffect, useRef } from "react";
import ChartJS from "chart.js/auto"; 
function Chart({ expenses }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const groupByCategory = (list) => {
    const totals = {};
    (list || []).forEach((item) => {
      const key = item.category || "Other";
      const amt = Number(item.amount || 0);
      totals[key] = (totals[key] || 0) + amt;
    });
    const labels = Object.keys(totals);
    const data = Object.values(totals);

    const empty = labels.length === 0 || data.every((v) => v === 0);
    return {
      labels: empty ? ["No data"] : labels,
      data: empty ? [1] : data,
      empty,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const raf = requestAnimationFrame(() => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { labels, data } = groupByCategory(expenses);

      chartRef.current = new ChartJS(ctx, {
        type: "doughnut",
        data: {
          labels,
          datasets: [
            {
              data,
              backgroundColor: [
                "rgba(4, 181, 122, 0.6)",
                "rgba(204, 130, 45, 0.6)",
                "rgba(72, 72, 206, 0.6)",
                "rgba(192, 71, 203, 0.6)",
                "rgba(249, 216, 85, 0.6)",
              ],
              borderColor: "rgba(80,80,90,0.8)",
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false, 
          animation: { duration: 300 },
          plugins: {
            legend: { position: "bottom" },
            tooltip: { enabled: true },
          },
        },
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    const { labels, data } = groupByCategory(expenses);

    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update();
  }, [expenses]);

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "16px",
    margin: "16px 0",
    borderRadius: "6px",
    background: "#fff",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ margin: "0 0 12px" }}>Charts</h2>
      <div style={{ height: "300px" }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
}

export default Chart;
