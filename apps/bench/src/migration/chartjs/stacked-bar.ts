import { BarController, BarElement, CategoryScale, Chart, Legend, LinearScale, Tooltip } from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

new Chart(document.querySelector('canvas')!, {
  type: 'bar',
  data: {
    labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026'],
    datasets: [
      { label: 'Online', data: [420, 465, 512, 630, 548, 587, 641, 772], backgroundColor: '#2563eb' },
      { label: 'Retail', data: [310, 298, 284, 352, 266, 259, 247, 305], backgroundColor: '#f97316' },
    ],
  },
  options: {
    interaction: { mode: 'index', intersect: false },
    scales: {
      x: { stacked: true },
      y: { stacked: true },
    },
  },
});
