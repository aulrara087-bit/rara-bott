const exploreButton = document.getElementById('exploreButton');
const yearEl = document.getElementById('year');
const productSelect = document.getElementById('product-select');
const productDescription = document.getElementById('productDescription');
const reviewText = document.getElementById('reviewText');
const reviewAuthor = document.getElementById('reviewAuthor');
const prevReview = document.getElementById('prevReview');
const nextReview = document.getElementById('nextReview');

const products = {
  product1: 'Website portofolio personal dengan tampilan futuristik, animasi halus, dan struktur yang mudah dijelajahi.',
  product2: 'Desain UI/UX modern untuk layanan digital, fokus pada tipografi, warna, dan pengalaman pengguna.',
  product3: 'Pengembangan front-end interaktif dengan fitur dinamis, responsif, dan presentasi profesional.'
};

const reviews = [
  {
    text: 'Rara membuat website yang sangat rapi dan futuristik. Setiap detail terasa profesional dan elegan.',
    author: 'Alya, Klien'
  },
  {
    text: 'Pengalaman kerja sama sangat menyenangkan. Desainnya modern dan mudah digunakan.',
    author: 'Dimas, Rekan'
  },
  {
    text: 'Review otomatis dan tampilan card membuat website ini terasa hidup. Sangat direkomendasikan.',
    author: 'Nadia, Pengunjung'
  }
];

let currentReview = 0;

function updateProductDescription() {
  const selected = productSelect.value;
  productDescription.textContent = products[selected] || 'Pilih produk untuk melihat ringkasan.';
}

function updateReview(index) {
  currentReview = (index + reviews.length) % reviews.length;
  reviewText.textContent = reviews[currentReview].text;
  reviewAuthor.textContent = `— ${reviews[currentReview].author}`;
}

function showNextReview() {
  updateReview(currentReview + 1);
}

function showPrevReview() {
  updateReview(currentReview - 1);
}

if (exploreButton) {
  exploreButton.addEventListener('click', () => {
    document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' });
  });
}

if (productSelect) {
  productSelect.addEventListener('change', updateProductDescription);
}

if (nextReview) {
  nextReview.addEventListener('click', showNextReview);
}

if (prevReview) {
  prevReview.addEventListener('click', showPrevReview);
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

updateProductDescription();
updateReview(0);
setInterval(showNextReview, 8000);
