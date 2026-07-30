// ---- SUAS FOTOS DO LEQUE ----
// capa.webp e fundo.webp não entram aqui: elas são as imagens de fundo (veja --cover-bg-image / --stage-bg-image em style.css)
// Ajuste caption e message como quiser - message é o texto que aparece quando vira a foto
const photos = [
  {img:"fotos/botanico.webp", caption:"jardim botânico", message:"Foi ali que percebi\nque algo ia mudar."},
  {img:"fotos/botanico2.webp", caption:"jardim botânico", message:"Contigo, até esperar\nvira coisa boa."},
  {img:"fotos/botanico3.webp", caption:"jardim botânico", message:"Queria guardar\naquele momento pra sempre."},
  {img:"fotos/familia.webp", caption:"em família", message:"Em um piscar\n de olhos, se tornou parte da familia."},
  {img:"fotos/tangua.webp", caption:"parque tanguá", message:"Em um piscar\n de olhos, se tornou parte da familia."},
  {img:"fotos/tangua2.webp", caption:"parque tanguá", message:"De mãos dadas,\nqualquer caminho serve."},
  {img:"fotos/tangua3.webp", caption:"parque tanguá", message:"Você tem esse dom\nde tornar tudo leve."},
  {img:"fotos/sofa.jpeg", caption:"manhã preguiçosa", message:"Meu local\nde paz."},
  {img:"fotos/sofa2.jpeg", caption:"manhã preguiçosa", message:"Nem precisa de plano,\nsó de você por perto."}
];

const fan = document.getElementById('fan');
const n = photos.length;
const arc = 150; // graus ocupados pelo leque
const start = -arc/2;

// pré-carrega as fotos em segundo plano, sem travar a abertura
const preloadedLarge = [];
photos.forEach((p,i)=>{
  const im = new Image();
  im.decoding = 'async';
  im.src = p.img;
  preloadedLarge[i] = p.img;
});

photos.forEach((p,i)=>{
  const angle = n>1 ? start + (arc/(n-1))*i : 0;
  const card = document.createElement('div');
  card.className='card';
  card.style.transform = `rotate(${angle}deg)`;
  card.innerHTML = `<img class="photo" src="${p.img}" alt="${p.caption}" decoding="async">`;
  card.addEventListener('click', ()=>openModal(i));
  fan.appendChild(card);
});

function openModal(i){
  const modal = document.getElementById('modal');
  const img = document.getElementById('modal-img');
  const cap = document.getElementById('modal-caption');
  const msg = document.getElementById('modal-message');
  const flipInner = document.getElementById('flip-inner');
  img.src = preloadedLarge[i];
  cap.textContent = photos[i].caption;
  msg.textContent = photos[i].message;
  flipInner.classList.remove('flipped');
  modal.classList.add('open');
}

document.getElementById('flip-btn').addEventListener('click', (e)=>{
  e.stopPropagation();
  document.getElementById('flip-inner').classList.toggle('flipped');
});
document.getElementById('modal-close').addEventListener('click', ()=>{
  document.getElementById('modal').classList.remove('open');
});
document.getElementById('modal').addEventListener('click', (e)=>{
  if(e.target.id==='modal') e.target.classList.remove('open');
});

// ---- capa -> stage ----
document.getElementById('cover').addEventListener('click', ()=>{
  document.getElementById('cover').classList.add('hidden');
  const music = document.getElementById('bg-music');
  music.play().catch(()=>{ /* sem fonte de áudio ainda */ });
});

// ---- controles ----
const pauseBtn = document.getElementById('pause-btn');
pauseBtn.addEventListener('click', ()=>{
  fan.classList.toggle('paused');
  pauseBtn.textContent = fan.classList.contains('paused') ? '▶' : '❚❚';
});

const musicBtn = document.getElementById('music-btn');
const music = document.getElementById('bg-music');
let muted = false;
musicBtn.addEventListener('click', ()=>{
  muted = !muted;
  music.muted = muted;
  musicBtn.style.opacity = muted ? 0.5 : 1;
  if(!muted) music.play().catch(()=>{});
});
