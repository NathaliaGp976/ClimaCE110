// Gráfico de probabilidade de chuva
const ctxChuva = document.getElementById("graficoChuva").getContext("2d");
new Chart(ctxChuva, {
  type: "bar",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    datasets: [{
      label: "Chuva (%)",
      data: [20, 35, 50, 10, 80, 65, 40],
      backgroundColor: "#0077b6"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      
      datalabels: {
        color: "black",
        anchor: "end",
        align: "top",
        font: { weight: "bold", size: 14 }
      }
    },
    scales: {
      y: { beginAtZero: true, max: 100 }
    }
  },
  plugins: [ChartDataLabels]
});

// Gráfico de temperatura
const ctxTemp = document.getElementById("graficoTemperatura").getContext("2d");
new Chart(ctxTemp, {
  type: "line",
  data: {
    labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4"],
    datasets: [{
      label: "Temperatura Média (°C)",
      data: [22, 24, 19, 27],
      borderColor: "#ff6600",
      backgroundColor: "rgba(255, 102, 0, 0.3)",
      fill: true,
      tension: 0.4
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      datalabels: {
        color: "#ff6600",
        anchor: "end",
        align: "top",
        font: { weight: "bold", size: 14 }
      }
    },
    scales: {
      y: { beginAtZero: false }
    }
  },
  plugins: [ChartDataLabels]
});
