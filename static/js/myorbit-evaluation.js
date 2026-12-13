const categoryLabels = [
  'Keluhan aplikasi dan kesalahan sistem',
  'Keluhan koneksi dan jaringan internet',
  'Keluhan lainnya',
  'Keluhan paket dan layanan internet',
  'Keluhan pelayanan pelanggan',
  'Keluhan pembayaran dan tagihan',
  'Keluhan perangkat dan modem'
];

const modelEvaluations = {
  svm: {
    name: 'Support Vector Machine',
    metrics: [0.804563, 0.819332, 0.804563, 0.809966],
    matrix: [
      [525, 9, 16, 28, 3, 1, 18],
      [17, 368, 4, 15, 3, 0, 8],
      [7, 3, 42, 3, 0, 0, 29],
      [38, 16, 14, 470, 5, 4, 53],
      [6, 1, 4, 2, 31, 3, 2],
      [0, 0, 0, 2, 2, 27, 2],
      [14, 13, 40, 9, 0, 0, 159]
    ],
    report: [
      ['0.86', '0.88', '0.87', 600],
      ['0.90', '0.89', '0.89', 415],
      ['0.35', '0.50', '0.41', 84],
      ['0.89', '0.78', '0.83', 600],
      ['0.70', '0.63', '0.67', 49],
      ['0.77', '0.82', '0.79', 33],
      ['0.59', '0.68', '0.63', 235]
    ]
  },
  'random-forest': {
    name: 'Random Forest',
    metrics: [0.799107, 0.809815, 0.799107, 0.802557],
    matrix: [
      [492, 12, 14, 40, 3, 6, 33],
      [4, 377, 1, 18, 3, 0, 12],
      [14, 2, 35, 2, 1, 0, 30],
      [24, 21, 10, 490, 3, 4, 48],
      [6, 1, 4, 7, 25, 0, 6],
      [1, 0, 1, 5, 0, 25, 1],
      [15, 11, 28, 13, 1, 0, 167]
    ],
    report: [
      ['0.88', '0.82', '0.85', 600],
      ['0.89', '0.91', '0.90', 415],
      ['0.38', '0.42', '0.40', 84],
      ['0.85', '0.82', '0.83', 600],
      ['0.69', '0.51', '0.59', 49],
      ['0.71', '0.76', '0.74', 33],
      ['0.56', '0.71', '0.63', 235]
    ]
  },
  'naive-bayes': {
    name: 'Naive Bayes',
    metrics: [0.718750, 0.745275, 0.718750, 0.725989],
    matrix: [
      [487, 14, 7, 31, 17, 10, 34],
      [16, 337, 4, 30, 13, 4, 11],
      [9, 7, 33, 9, 7, 5, 14],
      [64, 33, 14, 414, 18, 34, 23],
      [1, 0, 2, 0, 38, 5, 3],
      [0, 0, 0, 2, 0, 27, 4],
      [29, 20, 33, 21, 14, 5, 113]
    ],
    report: [
      ['0.80', '0.81', '0.81', 600],
      ['0.82', '0.81', '0.82', 415],
      ['0.35', '0.39', '0.37', 84],
      ['0.82', '0.69', '0.75', 600],
      ['0.35', '0.78', '0.48', 49],
      ['0.30', '0.82', '0.44', 33],
      ['0.57', '0.48', '0.52', 235]
    ]
  }
};

const comparisonMetrics = [
  ['Accuracy', 0],
  ['Precision weighted', 1],
  ['Recall weighted', 2],
  ['F1-score weighted', 3]
];

function renderModelComparison() {
  const chart = document.getElementById('model-comparison-chart');
  chart.replaceChildren();

  Object.values(modelEvaluations).forEach((evaluation) => {
    const model = document.createElement('div');
    model.className = 'grid gap-3 md:grid-cols-[180px_1fr]';

    const name = document.createElement('h4');
    name.className = 'text-sm font-semibold text-slate-700';
    name.textContent = evaluation.name;
    model.append(name);

    const metrics = document.createElement('div');
    metrics.className = 'grid gap-2 sm:grid-cols-2';
    comparisonMetrics.forEach(([label, index]) => {
      const row = document.createElement('div');
      row.className = 'grid grid-cols-[minmax(90px,auto)_1fr_48px] items-center gap-2 text-xs';

      const metricLabel = document.createElement('span');
      metricLabel.className = 'text-slate-500';
      metricLabel.textContent = label;

      const track = document.createElement('div');
      track.className = 'h-2 overflow-hidden rounded-full bg-slate-100';
      const bar = document.createElement('div');
      bar.className = 'h-full rounded-full bg-blue-600';
      bar.style.width = `${evaluation.metrics[index] * 100}%`;
      track.append(bar);

      const value = document.createElement('span');
      value.className = 'text-right font-medium text-slate-700';
      value.textContent = `${(evaluation.metrics[index] * 100).toLocaleString('id-ID', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}%`;

      row.append(metricLabel, track, value);
      metrics.append(row);
    });
    model.append(metrics);
    chart.append(model);
  });
}

function renderModelEvaluation() {
  const evaluation = modelEvaluations[document.getElementById('model-select').value];
  ['accuracy', 'precision', 'recall', 'f1'].forEach((metric, index) => {
    document.getElementById(`metric-${metric}`).textContent =
      `${(evaluation.metrics[index] * 100).toLocaleString('id-ID', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}%`;
  });

  const matrixHead = document.getElementById('matrix-head');
  matrixHead.replaceChildren();
  const headerRow = document.createElement('tr');
  ['Aktual / Prediksi', ...categoryLabels].forEach((label) => {
    const th = document.createElement('th');
    th.className = 'min-w-[130px] px-2 py-3 font-semibold text-slate-600';
    th.textContent = label;
    headerRow.append(th);
  });
  matrixHead.append(headerRow);

  const matrixBody = document.getElementById('matrix-body');
  matrixBody.replaceChildren();
  const maxValue = Math.max(...evaluation.matrix.flat());
  evaluation.matrix.forEach((values, rowIndex) => {
    const tr = document.createElement('tr');
    const labelCell = document.createElement('th');
    labelCell.className = 'px-2 py-3 text-left font-medium text-slate-700';
    labelCell.textContent = categoryLabels[rowIndex];
    tr.append(labelCell);
    values.forEach((value, columnIndex) => {
      const td = document.createElement('td');
      const intensity = value / maxValue;
      const red = Math.round(239 + (29 - 239) * intensity);
      const green = Math.round(246 + (78 - 246) * intensity);
      const blue = Math.round(255 + (216 - 255) * intensity);
      td.className = 'rounded-md border-2 border-white px-2 py-3 font-semibold';
      td.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
      td.style.color = intensity > 0.58 ? '#ffffff' : '#0f172a';
      td.textContent = value.toLocaleString('id-ID');
      td.setAttribute('aria-label', `${categoryLabels[rowIndex]} diprediksi sebagai ${categoryLabels[columnIndex]}: ${value} ulasan`);
      tr.append(td);
    });
    matrixBody.append(tr);
  });

  const reportBody = document.getElementById('report-body');
  reportBody.replaceChildren();
  evaluation.report.forEach((values, rowIndex) => {
    const tr = document.createElement('tr');
    const cells = [categoryLabels[rowIndex], ...values.map((value) => value.toLocaleString('id-ID'))];
    cells.forEach((value, cellIndex) => {
      const td = document.createElement(cellIndex === 0 ? 'th' : 'td');
      td.className = 'px-2 py-3 text-slate-700';
      td.textContent = value;
      tr.append(td);
    });
    reportBody.append(tr);
  });
}

document.getElementById('model-select').addEventListener('change', renderModelEvaluation);
renderModelComparison();
renderModelEvaluation();
