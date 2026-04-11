import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const ChartComponent = ({ dataPoints }) => {
  const data = {
    labels: dataPoints.map((_, i) => i),
    datasets: [
      {
        label: "CPU Usage",
        data: dataPoints,
        borderWidth: 2
      }
    ]
  };

  return <Line data={data} />;
};

export default ChartComponent;
