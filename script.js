const WHATSAPP_NUMBER = "6285701701838";
const waLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
function askProduct(product) { window.open(waLink(`Halo Batik Riziq, saya ingin bertanya tentang ${product}. Mohon info stok dan harganya.`), "_blank", "noopener,noreferrer"); }
document.getElementById("year").textContent = new Date().getFullYear();
const productPhotoButtons = document.querySelectorAll(".product-photo-button");
const photoDialog = document.getElementById("photoDialog");
const photoDialogImage = document.getElementById("photoDialogImage");
productPhotoButtons.forEach(button => button.addEventListener("click", () => {
  const image = button.querySelector("img");
  photoDialogImage.src = image.src;
  photoDialogImage.alt = image.alt;
  photoDialog.showModal();
}));
document.getElementById("closePhotoDialog").addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", e => { if (e.target === photoDialog) photoDialog.close(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && photoDialog.open) photoDialog.close(); });
const menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("navlinks");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("themeBtn").addEventListener("click", () => { document.body.classList.toggle("dark"); document.getElementById("themeBtn").textContent = document.body.classList.contains("dark") ? "☀" : "☾"; });
let activeFilter = "all"; const search = document.getElementById("searchInput"), cards = [...document.querySelectorAll(".product-card")];
function filterCards() { let q = search.value.toLowerCase(), shown = 0; cards.forEach(c => { let ok = (activeFilter === "all" || c.dataset.category === activeFilter) && c.dataset.name.includes(q); c.style.display = ok ? "" : "none"; if (ok) shown++; }); document.getElementById("emptyState").style.display = shown ? "none" : "block"; }
document.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => { document.querySelector(".filter.active").classList.remove("active"); b.classList.add("active"); activeFilter = b.dataset.filter; filterCards(); })); search.addEventListener("input", filterCards);
document.querySelectorAll(".faq-q").forEach(b => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));
document.getElementById("contactForm").addEventListener("submit", e => { e.preventDefault(); let n = document.getElementById("name").value, i = document.getElementById("interest").value, m = document.getElementById("message").value; window.open(waLink(`Halo Batik Riziq, saya ${n}.\nKeperluan: ${i}\nPesan: ${m}`), "_blank", "noopener,noreferrer"); });
const topBtn = document.getElementById("toTop"); window.addEventListener("scroll", () => { topBtn.style.display = window.scrollY > 500 ? "block" : "none" }); topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target) } }), { threshold: .12 }); document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const videoMore = document.getElementById("videoMore");
videoMore.addEventListener("click", () => {
  const open = videoMore.getAttribute("aria-expanded") !== "true";
  document.querySelectorAll(".video-extra").forEach(card => {
    card.hidden = !open;
    if (!open) card.querySelector("video").pause();
  });
  videoMore.setAttribute("aria-expanded", String(open));
  videoMore.textContent = open ? "Tampilkan lebih sedikit" : "Lihat lebih banyak";
});
