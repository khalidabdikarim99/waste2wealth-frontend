import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartComponent({ type, data, options = {}, className = "" }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current?.getContext("2d");
    if (!ctx) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Default colors for charts
    const defaultColors = {
      primary: "hsl(142, 76%, 36%)",
      accent: "hsl(25, 95%, 53%)",
      chart3: "hsl(210, 40%, 58%)",
      chart4: "hsl(280, 100%, 70%)",
      chart5: "hsl(160, 60%, 45%)",
    };

    // Enhanced data with default colors if not provided
    let enhancedData = { ...data };
    if (data.datasets) {
      enhancedData.datasets = data.datasets.map((dataset, index) => ({
        ...dataset,
        backgroundColor: dataset.backgroundColor || [
          defaultColors.primary,
          defaultColors.accent,
          defaultColors.chart3,
          defaultColors.chart4,
          defaultColors.chart5,
        ],
        borderColor: dataset.borderColor || defaultColors.primary,
        borderWidth: dataset.borderWidth || (type === "doughnut" || type === "pie" ? 0 : 2),
      }));
    }

    // Default options
    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: type !== "doughnut" && type !== "pie",
          position: "top",
        },
        tooltip: {
          mode: "index",
          intersect: false,
        },
      },
      scales: type === "doughnut" || type === "pie" ? undefined : {
        y: {
          beginAtZero: true,
          grid: {
            color: "hsl(214.3, 31.8%, 91.4%)",
          },
        },
        x: {
          grid: {
            color: type === "bar" ? "transparent" : "hsl(214.3, 31.8%, 91.4%)",
          },
        },
      },
      ...options,
    };

    // Create new chart
    chartInstance.current = new ChartJS(ctx, {
      type,
      data: enhancedData,
      options: defaultOptions,
    });

    // Cleanup function
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [type, data, options]);

  return (
    <div className={`relative ${className}`}>
      <canvas ref={chartRef} />
    </div>
  );
}

// Predefined chart components for common use cases
export function PieChart({ data, options, className }) {
  return (
    <ChartComponent 
      type="doughnut" 
      data={data} 
      options={options} 
      className={className}
    />
  );
}

export function LineChart({ data, options, className }) {
  return (
    <ChartComponent 
      type="line" 
      data={data} 
      options={options} 
      className={className}
    />
  );
}

export function BarChart({ data, options, className }) {
  return (
    <ChartComponent 
      type="bar" 
      data={data} 
      options={options} 
      className={className}
    />
  );
}
