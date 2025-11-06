// DATA PROYEK
const projects = [
  {id:1,title:"Dashboard Nilai",tag:"web",img:"assets/img/project1.jpg",desc:"Dashboard tabel responsif"},
  {id:2,title:"AI Sentiment Demo",tag:"ai",img:"assets/img/project2.jpg",desc:"Analisis sentimen sederhana"}
];

// PERSONALISASI: ubah nama fungsi bila ingin gaya sendiri
function tampilProyek(list){
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = "";
  list.forEach(p=>{
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    `;
    grid.appendChild(card);
  });
}

// FILTER PROYEK
document.getElementById("filter").addEventListener("change", e=>{
  const v = e.target.value;
  if(v === "all") tampilProyek(projects);
  else tampilProyek(projects.filter(p=>p.tag === v));
});

// THEME TOGGLE
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");
if(saved === "dark"){ root.classList.add("dark"); themeToggle.setAttribute("aria-pressed","true"); }
themeToggle.addEventListener("click", ()=>{
  const isDark = root.classList.toggle("dark");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// SUMMARIZER OFFLINE
document.getElementById("sumBtn").addEventListener("click", ()=>{
  const input = document.getElementById("sumInput").value.trim();
  const out = document.getElementById("sumOut");
  const status = document.getElementById("sumStatus");
  if(!input){ out.textContent = "Teks kosong"; status.textContent = ""; return; }
  status.textContent = "Memproses";
  // metode sederhana: ambil 3 kalimat pertama
  const sentences = input.split(/[.!?]\s/).filter(Boolean).slice(0,3).join(". ");
  out.textContent = sentences ? sentences + "." : "Tidak dapat merangkum";
  status.textContent = "Selesai";
});

// SENTIMENT DEMO SEDERHANA
const lexPos = ["bagus","baik","senang","hebat","terbaik","puas"];
const lexNeg = ["buruk","kecewa","sedih","jelek","gagal"];
document.getElementById("sentBtn").addEventListener("click", ()=>{
  const txt = document.getElementById("sentInput").value.toLowerCase();
  const out = document.getElementById("sentOut");
  if(!txt){ out.textContent = "Masukkan teks"; return; }
  let score = 0;
  lexPos.forEach(w=>{ if(txt.includes(w)) score += 1; });
  lexNeg.forEach(w=>{ if(txt.includes(w)) score -= 1; });
  let label = "Netral";
  if(score > 0) label = "Positif";
  if(score < 0) label = "Negatif";
  out.textContent = `Hasil: ${label} (skor ${score})`;
});

// inisialisasi tampilan proyek
tampilProyek(projects);
