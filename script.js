const starsEl = document.getElementById('stars');
const hatchBtn = document.getElementById('hatchBtn');
const egg = document.getElementById('egg');
const burst = document.getElementById('burst');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const newPet = document.getElementById('newPet');
const petName = document.getElementById('petName');
const hint = document.getElementById('hint');
const petDock = document.getElementById('petDock');

let stars = 0;
const pets = [
  ['🦄','Luna the Unicorn'],
  ['🐉','Spark the Dragon'],
  ['🐰','Moon Bunny'],
  ['🐼','Cotton Panda'],
  ['🦊','Crystal Fox'],
  ['🐬','Bubble Dolphin'],
  ['🐱','Rainbow Kitty'],
  ['🐶','Star Puppy']
];

function celebrate(message='Great job! +1 star'){
  stars++;
  starsEl.textContent = stars;
  hint.textContent = message;
  document.body.animate([
    {filter:'brightness(1)'},
    {filter:'brightness(1.25)'},
    {filter:'brightness(1)'}
  ],{duration:450});
  if(stars >= 3){ hint.textContent = 'Ready! Tap HATCH to meet a new pet!'; egg.classList.add('shake'); }
}

document.querySelectorAll('[data-correct="true"]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    e.stopPropagation();
    celebrate();
    btn.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:350});
  });
});

document.querySelectorAll('.mini-game').forEach(card=>{
  card.addEventListener('click',()=>{
    document.querySelectorAll('.mini-game').forEach(c=>c.classList.remove('active'));
    card.classList.add('active');
  });
});

hatchBtn.addEventListener('click',()=>{
  if(stars < 3){
    egg.classList.add('shake');
    hint.textContent = `You need ${3-stars} more star${3-stars===1?'':'s'} to hatch.`;
    setTimeout(()=>egg.classList.remove('shake'),700);
    return;
  }
  stars -= 3;
  starsEl.textContent = stars;
  egg.classList.add('shake','cracked');
  setTimeout(()=>{burst.classList.add('show')},550);
  setTimeout(()=>{
    const chosen = pets[Math.floor(Math.random()*pets.length)];
    newPet.textContent = chosen[0];
    petName.textContent = `You hatched ${chosen[1]}!`;
    modal.classList.add('show');
    egg.classList.remove('shake','cracked');
    burst.classList.remove('show');
    addPetButton(chosen[0]);
    hint.textContent = 'Play learning games to earn more stars.';
  },1250);
});

function addPetButton(icon){
  const btn = document.createElement('button');
  btn.innerHTML = `${icon}<span>New Pet</span>`;
  btn.animate([{transform:'scale(.2)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:800});
  petDock.appendChild(btn);
}

closeModal.addEventListener('click',()=>modal.classList.remove('show'));

document.getElementById('soundBtn').addEventListener('click', e=>{
  e.currentTarget.textContent = e.currentTarget.textContent === '🔊' ? '🔇' : '🔊';
});
