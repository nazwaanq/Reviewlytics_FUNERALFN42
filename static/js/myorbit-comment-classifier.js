const classifierForm = document.getElementById('myorbit-classifier-form');
const commentInput = document.getElementById('myorbit-comment');
const resultPanel = document.getElementById('myorbit-classifier-result');
const resultStatus = document.getElementById('classification-status');
const resultLabel = document.getElementById('classification-label');
const resultExplanation = document.getElementById('classification-explanation');
const resultMatches = document.getElementById('classification-matches');

function showResult(status, label, explanation, detail = '') {
  resultPanel.classList.remove('hidden');
  resultStatus.textContent = status;
  resultLabel.textContent = label;
  resultExplanation.textContent = explanation;
  resultMatches.textContent = detail;
  resultMatches.classList.toggle('hidden', !detail);
}

classifierForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = commentInput.value.trim();
  if (!text) {
    commentInput.focus();
    return;
  }
  showResult('Memproses', '...', 'Saat pertama kali, memuat model butuh waktu beberapa detik.');
  try {
    const data = await predictMyOrbit(text);
    if (!data.label) {
      showResult('Tidak dapat diklasifikasikan', '-', 'Tidak ada kata pada komentar ini yang dikenali model.');
      return;
    }
    showResult('Prediksi model SVM', data.label, 'Dihasilkan oleh Support Vector Machine dengan fitur TF-IDF.',
      `Teks setelah pra-pemrosesan: ${data.cleaned}`);
  } catch (error) {
    showResult('Gagal', '-', error.message);
  }
});

document.getElementById('clear-comment').addEventListener('click', () => {
  classifierForm.reset();
  resultPanel.classList.add('hidden');
  commentInput.focus();
});
