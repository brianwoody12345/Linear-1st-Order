const problems=[
 {title:'1) y′ + y = e^x', prompt:'μ=e^{∫1 dx}.',
  stepsOrdered:[
   'Standard form: y′ + 1·y = e^x → P(x)=1, Q(x)=e^x',
   'Integrating factor μ(x) = e^{∫1 dx} = e^{x}',
   'Multiply: e^{x} y′ + e^{x} y = e^{2x}',
   'Recognize derivative: (e^{x} y)′ = e^{2x}',
   'Integrate: e^{x} y = ∫ e^{2x} dx = (1/2) e^{2x} + C',
   'Solve for y: y = (1/2) e^{x} + C e^{-x}'
  ]},
 {title:'2) y′ − 2y = x', prompt:'μ=e^{∫(-2) dx}.',
  stepsOrdered:[
   'Standard form: y′ + (-2)·y = x → P(x)=-2, Q(x)=x',
   'Integrating factor μ(x) = e^{∫ -2 dx} = e^{-2x}',
   'Multiply: e^{-2x} y′ − 2 e^{-2x} y = x e^{-2x}',
   'Recognize derivative: (e^{-2x} y)′ = x e^{-2x}',
   'Integrate: e^{-2x} y = ∫ x e^{-2x} dx = -(1/2) x e^{-2x} − (1/4) e^{-2x} + C',
   'Solve for y: y = −(1/2) x − 1/4 + C e^{2x}'
  ]},
 {title:'3) y′ + (1/x) y = 2 (x>0)', prompt:'μ = x.',
  stepsOrdered:[
   'Standard form: y′ + (1/x)·y = 2 → P(x)=1/x, Q(x)=2',
   'Integrating factor μ(x) = e^{∫ (1/x) dx} = x',
   'Multiply: x y′ + y = 2x',
   'Recognize derivative: (x y)′ = 2x',
   'Integrate: x y = ∫ 2x dx = x^2 + C',
   'Solve for y: y = x + C/x'
  ]},
 {title:'4) y′ + tan x · y = sin x', prompt:'μ = sec x.',
  stepsOrdered:[
   'Standard form: y′ + tan x · y = sin x → P(x)=tan x, Q(x)=sin x',
   'Integrating factor μ(x) = e^{∫ tan x dx} = sec x',
   'Multiply: sec x · y′ + sec x tan x · y = sec x sin x = tan x',
   'Recognize derivative: (sec x · y)′ = tan x',
   'Integrate: sec x · y = ∫ tan x dx = -ln|cos x| + C',
   'Solve for y: y = cos x [ -ln|cos x| + C ]'
  ]},
 {title:'5) y′ + y = cos x', prompt:'μ=e^{x}.',
  stepsOrdered:[
   'Standard form: y′ + 1·y = cos x → P(x)=1, Q(x)=cos x',
   'Integrating factor μ(x) = e^{∫1 dx} = e^{x}',
   'Multiply: e^{x} y′ + e^{x} y = e^{x} cos x',
   'Recognize derivative: (e^{x} y)′ = e^{x} cos x',
   'Integrate: e^{x} y = ∫ e^{x} cos x dx = (1/2) e^{x} (sin x + cos x) + C',
   'Solve for y: y = (1/2)(sin x + cos x) + C e^{-x}'
  ]},
 {title:'6) y′ + 2y = e^{3x}', prompt:'μ=e^{2x}.',
  stepsOrdered:[
   'Standard form: y′ + 2·y = e^{3x} → P(x)=2, Q(x)=e^{3x}',
   'Integrating factor μ(x) = e^{∫2 dx} = e^{2x}',
   'Multiply: e^{2x} y′ + 2 e^{2x} y = e^{5x}',
   'Recognize derivative: (e^{2x} y)′ = e^{5x}',
   'Integrate: e^{2x} y = ∫ e^{5x} dx = (1/5) e^{5x} + C',
   'Solve for y: y = (1/5) e^{3x} + C e^{-2x}'
  ]},
 {title:'7) y′ − y = x e^{x}', prompt:'μ=e^{-x}.',
  stepsOrdered:[
   'Standard form: y′ + (-1)·y = x e^{x} → P(x)=-1, Q(x)=x e^{x}',
   'Integrating factor μ(x) = e^{∫ -1 dx} = e^{-x}',
   'Multiply: e^{-x} y′ − e^{-x} y = x',
   'Recognize derivative: (e^{-x} y)′ = x',
   'Integrate: e^{-x} y = ∫ x dx = x^2/2 + C',
   'Solve for y: y = e^{x} (x^2/2 + C)'
  ]},
 {title:'8) y′ + (2/x) y = sin x (x>0)', prompt:'μ = x^2.',
  stepsOrdered:[
   'Standard form: y′ + (2/x)·y = sin x → P(x)=2/x, Q(x)=sin x',
   'Integrating factor μ(x) = e^{∫ (2/x) dx} = x^2',
   'Multiply: x^2 y′ + 2x y = x^2 sin x',
   'Recognize derivative: (x^2 y)′ = x^2 sin x',
   'Integrate: x^2 y = ∫ x^2 sin x dx = -x^2 cos x + 2x sin x + 2 cos x + C',
   'Solve for y: y = -cos x + (2 sin x)/x + (2 cos x)/x^2 + C/x^2'
  ]},
 {title:'9) y′ + y tan x = sec x', prompt:'μ = sec x.',
  stepsOrdered:[
   'Standard form: y′ + (tan x)·y = sec x → P(x)=tan x, Q(x)=sec x',
   'Integrating factor μ(x) = e^{∫ tan x dx} = sec x',
   'Multiply: sec x · y′ + sec x tan x · y = sec^2 x',
   'Recognize derivative: (sec x · y)′ = sec^2 x',
   'Integrate: sec x · y = ∫ sec^2 x dx = tan x + C',
   'Solve for y: y = (tan x + C) / sec x = sin x + C cos x'
  ]},
 {title:'10) y′ + 3y = x^2', prompt:'μ = e^{3x}.',
  stepsOrdered:[
   'Standard form: y′ + 3·y = x^2 → P(x)=3, Q(x)=x^2',
   'Integrating factor μ(x) = e^{∫ 3 dx} = e^{3x}',
   'Multiply: e^{3x} y′ + 3 e^{3x} y = x^2 e^{3x}',
   'Recognize derivative: (e^{3x} y)′ = x^2 e^{3x}',
   'Integrate: e^{3x} y = ∫ x^2 e^{3x} dx = e^{3x}(x^2/3 − 2x/9 + 2/27) + C',
   'Solve for y: y = x^2/3 − 2x/9 + 2/27 + C e^{-3x}'
  ]},
 {title:'11) y′ − (1/x) y = x^2 (x>0)', prompt:'μ = 1/x.',
  stepsOrdered:[
   'Standard form: y′ + (−1/x)·y = x^2 → P(x)=−1/x, Q(x)=x^2',
   'Integrating factor μ(x) = e^{∫ (−1/x) dx} = 1/x',
   'Multiply: (1/x) y′ − (1/x^2) y = x',
   'Recognize derivative: (y/x)′ = x',
   'Integrate: y/x = ∫ x dx = x^2/2 + C',
   'Solve for y: y = (x^3)/2 + C x'
  ]},
 {title:'12) y′ + (2/x) y = 3x (x>0)', prompt:'μ = x^2.',
  stepsOrdered:[
   'Standard form: y′ + (2/x)·y = 3x → P(x)=2/x, Q(x)=3x',
   'Integrating factor μ(x) = e^{∫ (2/x) dx} = x^2',
   'Multiply: x^2 y′ + 2x y = 3x·x^2 = 3x^3',
   'Recognize derivative: (x^2 y)′ = 3x^3',
   'Integrate: x^2 y = ∫ 3x^3 dx = (3/4) x^4 + C',
   'Solve for y: y = (3/4) x^2 + C / x^2'
  ]},
 {title:'13) y′ + tan x · y = sec x tan x', prompt:'μ = sec x.',
  stepsOrdered:[
   'Standard form: y′ + tan x · y = sec x tan x → P(x)=tan x, Q(x)=sec x tan x',
   'Integrating factor μ(x) = e^{∫ tan x dx} = sec x',
   'Multiply: sec x · y′ + sec x tan x · y = sec^2 x tan x',
   'Recognize derivative: (sec x · y)′ = sec^2 x tan x',
   'Integrate: sec x · y = ∫ sec^2 x tan x dx = (1/2) sec^2 x + C',
   'Solve for y: y = (1/2) sec x + C cos x'
  ]},
 {title:'14) y′ + (1/2) y = e^{-x}', prompt:'μ = e^{x/2}.',
  stepsOrdered:[
   'Standard form: y′ + (1/2)·y = e^{-x} → P(x)=1/2, Q(x)=e^{-x}',
   'Integrating factor μ(x) = e^{∫ (1/2) dx} = e^{x/2}',
   'Multiply: e^{x/2} y′ + (1/2) e^{x/2} y = e^{-x/2}',
   'Recognize derivative: (e^{x/2} y)′ = e^{-x/2}',
   'Integrate: e^{x/2} y = ∫ e^{-x/2} dx = -2 e^{-x/2} + C',
   'Solve for y: y = -2 e^{-x} + C e^{-x/2}'
  ]},
 {title:'15) y′ + (3/x) y = x^2 (x>0)', prompt:'μ = x^3.',
  stepsOrdered:[
   'Standard form: y′ + (3/x)·y = x^2 → P(x)=3/x, Q(x)=x^2',
   'Integrating factor μ(x) = e^{∫ (3/x) dx} = x^3',
   'Multiply: x^3 y′ + 3x^2 y = x^5',
   'Recognize derivative: (x^3 y)′ = x^5',
   'Integrate: x^3 y = ∫ x^5 dx = x^6/6 + C',
   'Solve for y: y = x^3/6 + C / x^3'
  ]}
];
window.problems = problems;

// DOM helpers
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls) => { const d = document.createElement(tag); if(cls) d.className = cls; return d; };

// Elements
const pTitle = $("#pTitle"), pPrompt = $("#pPrompt"), slots = $("#slots"), pool = $("#pool");
const statusEl = $("#status"), prevBtn = $("#prev"), nextBtn = $("#next"), resetBtn = $("#reset"), pindex = $("#pindex");
const ptotal = $("#ptotal"), ptotal2 = $("#ptotal2");
ptotal.textContent = problems.length; ptotal2.textContent = problems.length;

let idx = 0, selectedChip = null;

function renderMath(el, src){
  el.innerHTML='';
  katex.render(src, el, {throwOnError:false});
}

// Audio cues
let ACtx=null; function ensureAudioCtx(){ if(!ACtx) ACtx=new (window.AudioContext||window.webkitAudioContext)(); }
function beep(f=880,d=0.12,v=0.18){ ensureAudioCtx(); const t0=ACtx.currentTime; const o=ACtx.createOscillator(), g=ACtx.createGain();
  o.frequency.value=f; o.type='sine'; g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(v,t0+0.01); g.gain.linearRampToValueAtTime(0.0001,t0+d);
  o.connect(g).connect(ACtx.destination); o.start(t0); o.stop(t0+d+0.02);}
function cue(ok){ try{ ok?beep(880,0.12,0.2):beep(220,0.18,0.22); }catch(_ ){} }

// Utils
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function closestByClass(el, cls){ while(el&&el!==document.body){ if(el.classList&&el.classList.contains(cls)) return el; el=el.parentNode; } return null; }

// Build problem
function loadProblem(){
  const P = problems[idx];
  pindex.textContent = (idx+1);
  renderMath(pTitle, (P.title.indexOf(':')!==-1?P.title.split(':').slice(1).join(':').trim():P.title));
  renderMath(pPrompt, (P.prompt.indexOf(':')!==-1?P.prompt.split(':').slice(1).join(':').trim():P.prompt));
  slots.innerHTML = '';
  pool.innerHTML = '';
  selectedChip = null;

  // slots
  P.stepsOrdered.forEach((s,i)=>{
    const slot=el('div','slot'); slot.dataset.pos=i;
    slot.ondragover = e=>e.preventDefault();
    slot.ondrop = onDrop;
    slot.addEventListener('touchstart',(e)=>{ e.preventDefault(); handleSlotTap(slot); },{passive:false});
    slot.addEventListener('click',()=>handleSlotTap(slot));
    slots.appendChild(slot);
  });

  // chips
  shuffle([...P.stepsOrdered]).forEach(s=>{
    const chip=el('div','chip');
    renderMath(chip, s);
    chip.dataset.correctPos = P.stepsOrdered.indexOf(s);
    chip.draggable = true;
    chip.ondragstart = onDrag;
    chip.addEventListener('touchstart',(e)=>{ e.preventDefault(); handleChipTap(chip); },{passive:false});
    chip.addEventListener('click',()=>handleChipTap(chip));
    pool.appendChild(chip);
  });

  statusEl.textContent='Drag (or tap) the first step.';
}

// Desktop DnD
let dragging=null; function onDrag(e){ dragging = closestByClass(e.target,'chip'); e.dataTransfer.setData('text','chip'); }
function onDrop(e){
  e.preventDefault();
  if(!dragging) return;
  const slot = e.currentTarget;
  placeIfCorrect(dragging, slot);
}

// Touch helpers
function handleChipTap(chip){
  if(chip.classList.contains('locked')) return;
  if(selectedChip && selectedChip!==chip) selectedChip.classList.remove('selected');
  if(chip.classList.toggle('selected')){ selectedChip=chip; statusEl.textContent='Now tap a slot to place it.'; ensureAudioCtx(); }
  else { selectedChip=null; statusEl.textContent='Select a step to place.'; }
}
function handleSlotTap(slot){
  if(!selectedChip) return;
  placeIfCorrect(selectedChip, slot);
}

// Placement logic
function placeIfCorrect(chip, slot){
  if(slot.firstChild){ flash(slot,false); statusEl.textContent='That slot is filled.'; cue(false); return; }
  const pos = parseInt(slot.dataset.pos), exp = parseInt(chip.dataset.correctPos);
  if(pos===exp){
    slot.appendChild(chip);
    chip.classList.add('locked'); chip.classList.remove('selected'); chip.draggable=false;
    flash(slot,true); statusEl.textContent=`Correct step ${pos+1}.`; cue(true);
    if([...slots.children].every(s=>s.firstChild)) statusEl.textContent='✅ Completed!';
  } else {
    flash(slot,false); statusEl.textContent='Not quite—try a different slot.'; cue(false);
  }
}

// Feedback
function flash(el, ok){ el.classList.remove('flash-green','flash-red'); void el.offsetWidth; el.classList.add(ok?'flash-green':'flash-red'); }

// Nav
prevBtn.onclick=()=>{ idx=(idx-1+problems.length)%problems.length; loadProblem(); }
nextBtn.onclick=()=>{ idx=(idx+1)%problems.length; loadProblem(); }
resetBtn.onclick=()=>{ loadProblem(); }

// Init
loadProblem();
