import 'chartjs-adapter-luxon';
import {
  Chart,
  Filler,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  TimeScale,
  Tooltip,
} from 'chart.js';

Chart.register(LineController, LineElement, PointElement, TimeScale, LinearScale, Filler, Tooltip);

new Chart(document.querySelector('canvas')!, {
  type: 'line',
  data: {
    labels: [
      '2026-01-05',
      '2026-01-12',
      '2026-01-19',
      '2026-01-26',
      '2026-02-02',
      '2026-02-09',
      '2026-02-16',
      '2026-02-23',
    ],
    datasets: [
      {
        label: 'Sessions',
        data: [1240, 1385, 1302, 1518, 1647, 1590, 1723, 1866],
        borderColor: '#2563eb',
        backgroundColor: '#93c5fd',
        fill: 'origin',
        tension: 0.4,
      },
    ],
  },
  options: {
    interaction: { mode: 'index', intersect: false },
    scales: {
      x: {
        type: 'time',
        time: { unit: 'week', tooltipFormat: 'MMM d, yyyy', displayFormats: { week: 'MMM d' } },
      },
      y: { beginAtZero: true },
    },
  },
});
