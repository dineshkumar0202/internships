import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface props {
  data: { activity: string; hours: number }[];
}
const TimeChart = ({ data }: props) => {
  const chartData = {
    labels: data.map((d) => d.activity),
    datasets: [
      {
        label: "Hours",
        data: data.map((d) => d.hours),
        backgroundColor: ["#ff6384", "#36a2eb", "#ffce56", "#a78bfa"],
        borderWidth: 1,
      },
    ],
  };

  return <Pie data={chartData} />;
};

export default TimeChart;
