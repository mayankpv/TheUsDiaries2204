const $=id=>document.getElementById(id);
const screens=["intro","name","anger","reaction","danger","bribe","letter","smile","success"];
const allowed=["pragya","jaan","dusky"];
let runCount=0;

function show(id){
  screens.forEach(x=>$(x).classList.add("hidden"));
  $(id).classList.remove("hidden");
  const n=Math.max(1,screens.indexOf(id)+1);
  $("progressBar").style.width=`${Math.min(100,n/screens.length*100)}%`;
  window.scrollTo({top:0,behavior:"smooth"});
}

$("obviousBtn").onclick=()=>{toast("I knew it 😌❤️");show("name")};
$("maybeBtn").onclick=()=>{
  $("introReply").textContent="Hmm... suspicious. Let me verify your identity 😤❤️";
  $("mascot").textContent="🧐";
  setTimeout(()=>show("name"),900);
};

function checkName(){
  const n=$("nameInput").value.trim().toLowerCase();
  if(allowed.includes(n)){toast("Access granted. Welcome, special person 💗");show("anger");}
  else{$("nameError").textContent="Nope 😤 This tiny website is only for someone special ❤️";$("nameInput").select()}
}
$("nameBtn").onclick=checkName;
$("nameInput").addEventListener("keydown",e=>{if(e.key==="Enter")checkName()});

document.querySelectorAll(".anger-card").forEach(b=>b.onclick=()=>{
  const level=b.dataset.level;
  if(level==="high"){show("danger");resetNo();return}
  if(level==="low"){
    $("reactionEmoji").textContent="🥰";
    $("reactionTitle").textContent="Bas thodu sa? 😌❤️";
    $("reactionText").innerHTML="Awww... toh ek choti si smile toh banti hai.<br>Gussa officially <b>10% allowed</b> hai. 😂💕";
  }else{
    $("reactionEmoji").textContent="🥺👉👈";
    $("reactionTitle").textContent="Ok ok... samajh gaya! 😭";
    $("reactionText").innerHTML="Sorry! Ab manaane ki duty meri.<br>Ek virtual hug, ek cute smile aur <b>zero arguments.</b> 🤗❤️";
  }
  show("reaction");
});
$("reactionNext").onclick=()=>show("letter");

const runMessages=[
  "Arey please 🥺",
  "Ek chance toh do 😭",
  "Dekho main pair pakadne wala hoon 😭",
  "Tum mujhe maaf nahi karogi? 🥺",
  "Okay okay... I'll keep running 😭",
  "Bas karo yaar 😭 mujhe pakad hi nahi pa rahi ho 😂",
  "Last warning: please maan jao ❤️"
];

function moveNo(){
  runCount++;
  const w=$("noBtn").offsetWidth||110,h=$("noBtn").offsetHeight||50;
  const x=18+Math.random()*Math.max(20,innerWidth-w-36);
  const y=70+Math.random()*Math.max(20,innerHeight-h-100);
  $("noBtn").style.left=x+"px";
  $("noBtn").style.top=y+"px";
  $("noBtn").style.transform=`rotate(${Math.random()*14-7}deg)`;
  $("runMessage").textContent=runMessages[Math.min(runCount-1,runMessages.length-1)];
}
["mouseenter","pointerdown","touchstart"].forEach(ev=>$("noBtn").addEventListener(ev,e=>{e.preventDefault();moveNo()},{passive:false}));
$("forgiveBtn").onclick=()=>{show("bribe");runCount=0};

function resetNo(){
  $("noBtn").style.left="50%";$("noBtn").style.top="auto";$("noBtn").style.bottom="32%";$("noBtn").style.transform="translateX(80px)";
  $("runMessage").textContent='Try clicking “Nahi” if you dare 😏';
}
window.addEventListener("resize",()=>{if(!$("danger").classList.contains("hidden"))resetNo()});

document.querySelectorAll("[data-bribe]").forEach(b=>b.onclick=()=>{
  const v=b.dataset.bribe;
  const messages={
    "🍫":"Chocolate bribe accepted... maybe. 🍫😌",
    "🌹":"Flowers? Okay, that's actually cute. 🌹🥺",
    "🤗":"One tight hug coming right up. 🤗❤️",
    "🍕":"Favourite food? Now we're talking. 🍕😂",
    "🎬":"Movie + snacks + no fighting. Deal? 🎬💕"
  };
  $("bribeReply").textContent=messages[v];
  $("bribeForgive").classList.remove("hidden");
});
$("bribeForgive").onclick=()=>show("letter");

$("openLetter").onclick=()=>{
  $("letterText").classList.remove("hidden");
  $("openLetter").classList.add("hidden");
  setTimeout(()=>$("smileQuestion").classList.remove("hidden"),600);
};
$("smileQuestion").onclick=()=>show("smile");

$("yesSmile").onclick=()=>{show("success");confetti()};
$("noSmile").onclick=()=>{
  $("smileReply").textContent="Liar. 😌 Try again... I know that smile is hiding somewhere ❤️";
  $("mascot").textContent="🥺";
  toast("Come on... just one tiny smile 🥺");
};
$("restart").onclick=()=>show("intro");

function toast(t){
  const el=$("toast");el.textContent=t;el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2200);
}
function confetti(){
  const box=$("confetti");box.innerHTML="";
  const icons=["❤️","💕","💖","✨","🥰","🌹","💗","💫"];
  for(let i=0;i<65;i++){
    const x=document.createElement("i");x.textContent=icons[Math.floor(Math.random()*icons.length)];
    x.style.left=Math.random()*100+"%";x.style.animationDelay=Math.random()*.9+"s";x.style.fontSize=14+Math.random()*20+"px";box.appendChild(x);
  }
  setTimeout(()=>box.innerHTML="",3600);
}
