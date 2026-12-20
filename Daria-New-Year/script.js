const $ = (s) => document.querySelector(s);
const startBtn=$("#startBtn"), boot=$("#boot"), terminal=$("#terminal"), progress=$("#progressBar");
const bootStatus=$("#bootStatus"), toast=$("#toast");
const bootLines=[
"> checking snow engine... OK",
"> loading 2027 optimism module... OK",
"> removing boring moments... 87%",
"> installing luck, laughs and good vibes...",
"> warning: high probability of awesome adventures",
"> DARIA.EXE successfully launched ✓"
];
startBtn.addEventListener("click",()=>{
 boot.classList.remove("hidden");boot.scrollIntoView({behavior:"smooth",block:"center"});
 terminal.innerHTML="";let i=0;
 const timer=setInterval(()=>{if(i<bootLines.length){const p=document.createElement("p");p.textContent=bootLines[i++];terminal.append(p);progress.style.width=`${i/bootLines.length*100}%`;}else{clearInterval(timer);bootStatus.textContent="ГОТОВО. ПРАЗДНИЧНЫЙ РЕЖИМ АКТИВЕН ✓";$("#dashboard").scrollIntoView({behavior:"smooth"});}},380);
});
document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>openModal(btn.dataset.open)));
document.querySelectorAll(".close,.close-action").forEach(btn=>btn.addEventListener("click",()=>btn.closest(".modal").classList.add("hidden")));
document.querySelectorAll(".modal").forEach(modal=>modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal").forEach(m=>m.classList.add("hidden"))});
function openModal(id){$("#"+id).classList.remove("hidden")}
const fortunes=[
"В этом году тебя ждёт неожиданная удача. Возможно, даже автобус приедет вовремя. 🚌",
"Один случайный день подарит историю, которую будешь вспоминать весь год. ✨",
"Тебя ждёт много поводов гордиться собой. Не забудь иногда хвалить себя!",
"Скоро появится классная возможность. Главное — не проспать её 😎",
"Финансовый прогноз: деньги будут приходить. А вот уходить перестанут не обещали 💸",
"Уровень везения повышен. Можно смело пробовать что-то новое 🚀"
];
$("#fortuneBtn").addEventListener("click",()=>{$("#fortuneText").textContent=fortunes[Math.floor(Math.random()*fortunes.length)];});
const quizAnswers=[
"Правильный ответ: все три! В 2027 удача идёт комплектом. 🍀",
"Система решила: тебе положен бонусный год. Забирай! 🎉",
"Тест пройден. Диагноз: слишком много потенциала для скучного года 😎"
];
$("#answers").addEventListener("click",e=>{if(e.target.dataset.answer){$("#quizResult").textContent=quizAnswers[Math.floor(Math.random()*quizAnswers.length)];$("#quizQuestion").textContent="Результат вычислен. Научная точность — 0%, позитив — 100%.";$("#answers").querySelectorAll("button").forEach(b=>b.disabled=true);}});
let gameTimer=null,spawnTimer=null,score=0,remaining=15;
function stopGame(){clearInterval(gameTimer);clearInterval(spawnTimer);gameTimer=null;spawnTimer=null;$("#gameField").querySelectorAll(".snow-target").forEach(x=>x.remove());}
$("#gameStart").addEventListener("click",()=>{
 stopGame();score=0;remaining=15;$("#score").textContent=score;$("#time").textContent=remaining;$("#gameResult").textContent="";$("#gameField").querySelector(".game-start")?.remove();$("#gameStart").disabled=true;
 spawnTimer=setInterval(()=>{
  const field=$("#gameField"),target=document.createElement("button");target.className="snow-target";target.textContent=["❄","✦","☃","✨"][Math.floor(Math.random()*4)];
  target.style.left=`${Math.random()*85}%`;target.style.top=`${Math.random()*75}%`;
  target.addEventListener("click",()=>{score++;$("#score").textContent=score;target.remove()});field.append(target);setTimeout(()=>target.remove(),850);
 },380);
 gameTimer=setInterval(()=>{remaining--;$("#time").textContent=remaining;if(remaining<=0){stopGame();$("#gameStart").disabled=false;$("#gameResult").textContent=`Время! Твой результат: ${score}. ${score>=15?"Реакция как у кибер-ниндзя!":"Разминка пройдена. В следующий раз снежинки не уйдут 😁"}`;}},1000);
});
$("#soundToggle").addEventListener("click",()=>{const btn=$("#soundToggle");const on=btn.dataset.on!=="1";btn.dataset.on=on?"1":"0";btn.querySelector("span").textContent=on?"ЗВУК: ВКЛ":"ЗВУК: ВЫКЛ";showToast(on?"Звуковая кнопка активна (музыка не подключена)":"Тихий режим включён");});
function showToast(message){toast.textContent=message;toast.classList.remove("hidden");setTimeout(()=>toast.classList.add("hidden"),2200)}
const snow=$("#snow");for(let i=0;i<55;i++){const f=document.createElement("span");f.className="flake";f.textContent=Math.random()>.5?"•":"❄";f.style.left=Math.random()*100+"%";f.style.fontSize=7+Math.random()*12+"px";f.style.animationDuration=8+Math.random()*15+"s";f.style.animationDelay=-Math.random()*20+"s";snow.append(f)}

// Финальный опрос. Кнопка «Нет» один раз ускользает, но после этого остаётся доступной.
const pollYes = document.querySelector("#pollYes");
const pollNo = document.querySelector("#pollNo");
const pollHint = document.querySelector("#pollHint");
const pollResult = document.querySelector("#pollResult");
const pollNoResult = document.querySelector("#pollNoResult");
let noDodged = false;

pollNo.addEventListener("click", () => {
  if (!noDodged) {
    noDodged = true;
    pollNo.classList.add("dodged");
    pollNo.style.transform = "translate(48px, -28px) rotate(7deg)";
    pollHint.textContent = "Ха! Кнопка «Нет» решила сыграть в прятки. Но теперь она на месте — выбирай спокойно 😁";
    setTimeout(() => {
      pollNo.style.transform = "";
      pollNo.classList.remove("dodged");
    }, 650);
    return;
  }
  pollResult.classList.add("hidden");
  pollNoResult.classList.remove("hidden");
  pollHint.textContent = "Ответ сохранён на этой странице.";
});

pollYes.addEventListener("click", () => {
  pollNoResult.classList.add("hidden");
  pollResult.classList.remove("hidden");
  pollHint.textContent = "Секретный ответ успешно получен.";
  pollYes.textContent = "ОТВЕТ ОТПРАЗДНОВАН ✓";
  pollYes.disabled = true;
  pollYes.style.opacity = ".75";
  pollResult.scrollIntoView({behavior:"smooth",block:"center"});
  if (typeof launchConfetti === "function") launchConfetti(100);
});
