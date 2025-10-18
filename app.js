// Home romantic line rotator (same palette)
const PHRASES = [
  "今晚的月色很乖，像把心事藏好替我说喜欢。",
  "风从操场尽头吹过来，你的名字顺着晚霞亮了一下。",
  "愿你所有的等待都有回应，所有的奔赴都被珍惜。",
  "我们要做彼此独一份的惊喜。",
];
let phraseIdx = 0;
function rotatePhrase(){ const el = document.getElementById('romanceLine'); if(!el) return; el.textContent = PHRASES[phraseIdx++ % PHRASES.length]; }
document.addEventListener('DOMContentLoaded', ()=>{ rotatePhrase(); setInterval(rotatePhrase, 5500); });

// Quiz controls
const form = document.getElementById('infoForm');
const quiz = document.getElementById('quiz');
const quizClose = document.getElementById('quizClose');
const quizBody = document.getElementById('quizBody');
const prog = document.getElementById('prog');
const progText = document.getElementById('progText');
const prevQ = document.getElementById('prevQ');
const nextQ = document.getElementById('nextQ');
const posterSection = document.getElementById('posterSection');
const backHome = document.getElementById('backHome');

let current = 0;
const answers = new Array(MBTI.MBTI_QUESTIONS.length).fill(3);

form.addEventListener('submit', e=>{
  e.preventDefault();
  current = 0; openQuiz();
});

function openQuiz(){
  quiz.classList.remove('hidden');
  renderStep();
  updateProgress();
  prevQ.disabled = current === 0;
}
quizClose.addEventListener('click', ()=> quiz.classList.add('hidden'));

function renderStep(){
  const q = MBTI.MBTI_QUESTIONS[current];
  quizBody.innerHTML = `
    <div class="q">
      <h3>${current+1}. ${q.t}</h3>
      <div class="option">
        <label class="opt"><input type="radio" name="ans" value="1"/> 更偏向 A：${q.a}</label>
        <label class="opt"><input type="radio" name="ans" value="5"/> 更偏向 B：${q.b}</label>
      </div>
      <div class="q slider">
        <input type="range" min="1" max="5" step="1" value="${answers[current]||3}" id="range" />
        <div class="tip">向左靠近 A · 向右靠近 B（滑块更长更好拖动）</div>
      </div>
    </div>`;
  const slider = quizBody.querySelector('#range');
  const radios = quizBody.querySelectorAll('input[name="ans"]');
  const setVal = v => answers[current] = Number(v);
  slider.addEventListener('input', ()=> setVal(slider.value));
  radios.forEach(r=> r.addEventListener('change', ()=> setVal(r.value)));
  quizBody.scrollTo({top:0, behavior:'instant'});
}

function updateProgress(){
  const pct = Math.round(((current) / MBTI.MBTI_QUESTIONS.length) * 100);
  prog.style.width = pct + '%';  progText.textContent = `${current}/${MBTI.MBTI_QUESTIONS.length}`;
  prevQ.disabled = current === 0;
}

// Next/Prev behavior — last "下一题" directly finishes
nextQ.addEventListener('click', async ()=>{
  if(current < MBTI.MBTI_QUESTIONS.length-1){
    current++; renderStep(); updateProgress();
  }else{
    // finish directly (no submit button)
    const {type} = MBTI.computeMBTI(answers);
    const name = document.getElementById('name').value.trim();
    const college = document.getElementById('college').value.trim();
    const studentId = document.getElementById('studentId').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    const rec = {name, college, studentId, gender, mbti:type, ts: Date.now()};

    const list = JSON.parse(localStorage.getItem('hubu_mbti_records')||'[]').filter(x=>x.studentId!==studentId);
    list.push(rec);
    localStorage.setItem('hubu_mbti_records', JSON.stringify(list));

    try{ confetti(); }catch(e){}
    quiz.classList.add('hidden');
    posterSection.classList.remove('hidden');
    await document.fonts.ready;
    const traits = Poster.traitsFromMBTI(type);
    const phrase = Poster.ROMANTIC_LINES[Math.floor(Math.random()*Poster.ROMANTIC_LINES.length)];
    Poster.drawPoster({name: rec.name, college: rec.college, mbti: rec.mbti, traits, phrase});
  }
});
prevQ.addEventListener('click', ()=>{ if(current>0){ current--; renderStep(); updateProgress(); }});

backHome.addEventListener('click', ()=>{
  posterSection.classList.add('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
});
