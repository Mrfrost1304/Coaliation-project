import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Legend
);

const BloodPressureChart = ({ history }) => {
  if (!history || history.length === 0) {
    return (
      <div className="p-4 bg-white rounded-xl shadow-md w-full">
        <p>No blood pressure data available</p>
      </div>
    );
  }

  // Get last 6 months of data (history is already in chronological order from API)
  // Reverse to show oldest to newest for the chart
  const lastSixMonths = history.slice(0, 6).reverse();
  
  const months = lastSixMonths.map((h) => {
    // Get first 3 letters of month name and format as "Oct, 2023"
    const monthShort = h.month.slice(0, 3);
    return `${monthShort}, ${h.year}`;
  });

  const systolic = lastSixMonths.map((h) => h.blood_pressure.systolic.value);
  const diastolic = lastSixMonths.map((h) => h.blood_pressure.diastolic.value);

  const data = {
    labels: months,
    datasets: [
      {
        label: "Systolic",
        data: systolic,
        borderColor: "#D66BD0",
        backgroundColor: "#D66BD0",
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        borderWidth: 3,
        pointBackgroundColor: "#D66BD0",
      },
      {
        label: "Diastolic",
        data: diastolic,
        borderColor: "#6A4FE7",
        backgroundColor: "#6A4FE7",
        tension: 0.4,
        fill: false,
        pointRadius: 4,
        pointBackgroundColor: "#6A4FE7",
      },
    ],
  };

  // Latest month data (first item in original history array)
  const latestData = history[0];
  const { systolic: sys, diastolic: dia } = latestData.blood_pressure;

  return (
    <div className="flex flex-col lg:flex-row p-4 bg-[#F4F0FE] rounded-xl shadow-md w-full ">
      {/* Chart Section */}
      <div className="w-full lg:w-3/4">
        <div className="flex justify-between items-center mb-3">
          
          <p className="text-sm text-gray-500 cursor-pointer">Last 6 months ▾</p>
        </div>

        <Line
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: true,
            plugins: { 
              legend: { display: false },
              tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 1,
              }
            
            },
            scales: {
              y: { 
                beginAtZero: false,
                min: 60,
                max: 180,
                ticks: {
                  stepSize: 20,
                },
                grid: { 
                  color: "#eee",
                  drawBorder: false,
                } 
              },
              x: { 
                grid: { display: false },
                ticks: {
                  font: {
                    size: 12,
                  }
                }
              },
            },
          }}
        />
      </div>

      {/* Divider */}
      <div className="hidden lg:flex border-l border-dashed mx-4"></div>

      {/* Stats Section */}
      <div className="w-full lg:w-1/4 flex flex-col justify-center gap-4">
        {/* Systolic */}
        <div>
          <p className="text-[#D66BD0] font-medium">● Systolic</p>
          <span className="text-2xl font-bold">{sys.value}</span>
          <p className="text-sm text-gray-500">{sys.levels}</p>
        </div>

        <hr />

        {/* Diastolic */}
        <div>
          <p className="text-[#6A4FE7] font-medium">● Diastolic</p>
          <span className="text-2xl font-bold">{dia.value}</span>
          <p className="text-sm text-gray-500">{dia.levels}</p>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
