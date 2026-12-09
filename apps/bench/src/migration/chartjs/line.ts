import {
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

new Chart(document.querySelector('canvas')!, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Desktop',
        data: [186, 305, 237, 73, 209, 214, 268, 291],
        borderColor: '#2563eb',
        backgroundColor: '#2563eb',
        tension: 0.4,
      },
      {
        label: 'Mobile',
        data: [80, 200, 120, 190, 130, 140, 175, 162],
        borderColor: '#f97316',
        backgroundColor: '#f97316',
        tension: 0.4,
      },
    ],
  },
  options: {
    interaction: { mode: 'index', intersect: false },
  },
});
