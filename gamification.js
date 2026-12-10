import { todayKey } from './storage.js';
export const xpForNextLevel=(level)=>100+(Math.max(1,level)-1)*50;
export function getLevelInfo(totalXP=0){let level=1,remaining=Math.max(0,Number(totalXP)||0),need=xpForNextLevel(level);while(remaining>=need&&level<999){remaining-=need;level++;need=xpForNextLevel(level)}return {level,currentXP:remaining,nextXP:need,percent:Math.min(100,Math.round(remaining/need*100))}}
export const achievementsCatalog=[
{id:'first-quiz',name:'Langkah Pertama',desc:'Selesaikan kuis pertamamu.',icon:'🚀',xp:30,coins:15,check:s=>s.history.length>=1},
{id:'three-days',name:'Mulai Konsisten',desc:'Belajar selama 3 hari berbeda.',icon:'🔥',xp:40,coins:20,check:s=>s.streak.activeDates.length>=3},
{id:'quiz-25',name:'Pelajar Aktif',desc:'Selesaikan 25 kuis.',icon:'📚',xp:100,coins:50,check:s=>s.history.length>=25},
{id:'perfect',name:'Nilai Sempurna',desc:'Dapatkan nilai 100.',icon:'💯',xp:50,coins:25,check:s=>s.history.some(h=>h.score===100)},
{id:'math-master',name:'Jago Matematika',desc:'Akurasi Matematika minimal 85% dari 10 soal.',icon:'🧮',xp:75,coins:35,check:s=>skillAccuracy(s,'Matematika')>=85&&skillAttempts(s,'Matematika')>=10},
{id:'collector',name:'Kolektor',desc:'Buka 5 achievement.',icon:'🏅',xp:60,coins:30,check:s=>s.achievements.length>=5},
{id:'streak-7',name:'Tujuh Hari Hebat',desc:'Capai streak 7 hari.',icon:'🌟',xp:100,coins:50,check:s=>s.streak.best>=7},
{id:'material-6',name:'Penjelajah Materi',desc:'Selesaikan 6 materi.',icon:'🗺️',xp:50,coins:25,check:s=>s.materialCompleted.length>=6},
{id:'all-subjects',name:'Empat Penjuru Ilmu',desc:'Kerjakan kuis dari keempat mata pelajaran.',icon:'🎯',xp:80,coins:40,check:s=>new Set(s.history.map(h=>h.subject)).size>=4},
{id:'quiz-10',name:'Sepuluh Tantangan',desc:'Selesaikan 10 kuis.',icon:'🏆',xp:60,coins:30,check:s=>s.history.length>=10},
{id:'bookworm',name:'Pembaca Tekun',desc:'Simpan 5 soal sebagai bookmark.',icon:'🔖',xp:30,coins:15,check:s=>s.bookmarks.length>=5}
];
function skillAttempts(s,subject){return s.history.filter(h=>h.subject===subject).reduce((n,h)=>n+(h.total||0),0)}
function skillAccuracy(s,subject){const rows=s.history.filter(h=>h.subject===subject);const total=rows.reduce((n,h)=>n+(h.total||0),0),correct=rows.reduce((n,h)=>n+(h.correct||0),0);return total?Math.round(correct/total*100):0}
export function updateStreak(state,date=new Date()){const day=todayKey(date);if(state.streak.lastDate===day)return;const yesterday=new Date(date);yesterday.setDate(yesterday.getDate()-1);const y=todayKey(yesterday);state.streak.current=state.streak.lastDate===y?state.streak.current+1:1;state.streak.best=Math.max(state.streak.best,state.streak.current);state.streak.lastDate=day;if(!state.streak.activeDates.includes(day))state.streak.activeDates.push(day);state.streak.activeDates=state.streak.activeDates.slice(-400)}
function checkAchievements(state){const unlocked=[];for(const a of achievementsCatalog){if(!state.achievements.includes(a.id)&&a.check(state)){state.achievements.push(a.id);state.profile.xp+=a.xp;state.profile.coins+=a.coins;unlocked.push(a)}}return unlocked}
export function grantMilestoneRewards(state){state.milestoneClaims=state.milestoneClaims||[];const level=getLevelInfo(state.profile.xp).level,unlocked=[];for(const [milestone,coins] of [[5,50],[10,100],[15,150],[20,200],[25,250]])if(level>=milestone&&!state.milestoneClaims.includes(milestone)){state.milestoneClaims.push(milestone);state.profile.coins+=coins;unlocked.push({level:milestone,coins})}state.profile.level=level;return unlocked}
export function applyQuizRewards(state,result){const day=todayKey();const fingerprint=[result.grade,result.subject,...[...result.questionIds].sort()].join('|');const rewardKey=`${day}:${fingerprint}`;let xp=0,coins=0,duplicate=state.rewardLedger.includes(rewardKey);const correct=Number(result.correct)||0,total=Number(result.total)||0;const hard=result.questions.filter(q=>q.difficulty==='Sulit').length;const medium=result.questions.filter(q=>q.difficulty==='Sedang').length;if(!duplicate){xp=correct*10+20+hard*5+medium*2;coins=Math.floor(correct*2+Math.max(0,result.score-50)/10);const earnedToday=state.history.filter(h=>h.date===day).reduce((n,h)=>n+(h.xpEarned||0),0);const coinsToday=state.history.filter(h=>h.date===day).reduce((n,h)=>n+(h.coinsEarned||0),0);xp=Math.min(xp,Math.max(0,300-earnedToday));coins=Math.min(coins,Math.max(0,100-coinsToday));state.profile.xp+=xp;state.profile.coins+=coins;state.rewardLedger.push(rewardKey);state.rewardLedger=state.rewardLedger.slice(-500)}
  updateStreak(state);const seasonCheck=ensureSeason(state);state.season.xp+=xp;const level=getLevelInfo(state.profile.xp);state.profile.level=level.level;
  const newAchievements=checkAchievements(state);const milestones=grantMilestoneRewards(state);const finalLevel=getLevelInfo(state.profile.xp);state.profile.level=finalLevel.level;const questUpdates=getQuestProgress(state);return {xp,coins,duplicate,level:finalLevel,newAchievements,milestones,questUpdates,seasonCheck};}
export function markMaterialComplete(state,id){if(!state.materialCompleted.includes(id))state.materialCompleted.push(id);state.materialActivity=state.materialActivity||[];const day=todayKey();if(!state.materialActivity.some(x=>x.date===day&&x.id===id))state.materialActivity.push({id,date:day});updateStreak(state);const unlocked=checkAchievements(state);grantMilestoneRewards(state);return unlocked}
export function getQuestDefinitions(){return {daily:[
{id:'daily-quiz',title:'Pemanasan Harian',desc:'Selesaikan 1 kuis.',goal:1,unit:'kuis',xp:30,coins:12,measure:s=>s.history.filter(h=>h.date===todayKey()).length},
{id:'daily-answers',title:'Sepuluh Jawaban',desc:'Jawab 10 soal hari ini.',goal:10,unit:'soal',xp:25,coins:10,measure:s=>s.history.filter(h=>h.date===todayKey()).reduce((n,h)=>n+h.total,0)},
{id:'daily-material',title:'Baca dan Pahami',desc:'Pelajari 1 materi hari ini.',goal:1,unit:'materi',xp:20,coins:8,measure:s=>(s.materialActivity||[]).filter(a=>a.date===todayKey()).length},
{id:'daily-xp',title:'Kumpulkan Energi',desc:'Dapatkan 50 XP hari ini.',goal:50,unit:'XP',xp:25,coins:10,measure:s=>s.history.filter(h=>h.date===todayKey()).reduce((n,h)=>n+(h.xpEarned||0),0)}
],weekly:[
{id:'weekly-quiz',title:'Sepuluh Kuis',desc:'Selesaikan 10 kuis minggu ini.',goal:10,unit:'kuis',xp:100,coins:45,measure:s=>s.history.filter(h=>sameWeek(h.date)).length},
{id:'weekly-subjects',title:'Jelajah Mata Pelajaran',desc:'Pelajari 3 mata pelajaran berbeda lewat kuis.',goal:3,unit:'mapel',xp:80,coins:35,measure:s=>new Set(s.history.filter(h=>sameWeek(h.date)).map(h=>h.subject)).size},
{id:'weekly-answers',title:'Seratus Soal',desc:'Jawab 100 soal minggu ini.',goal:100,unit:'soal',xp:100,coins:40,measure:s=>s.history.filter(h=>sameWeek(h.date)).reduce((n,h)=>n+h.total,0)},
{id:'weekly-xp',title:'Energi Mingguan',desc:'Dapatkan 500 XP dari belajar minggu ini.',goal:500,unit:'XP',xp:150,coins:60,measure:s=>s.history.filter(h=>sameWeek(h.date)).reduce((n,h)=>n+(h.xpEarned||0),0)}
]}}
function sameWeek(dateStr){const d=new Date(`${dateStr}T12:00:00`),now=new Date();const start=new Date(now);start.setDate(now.getDate()-((now.getDay()+6)%7));start.setHours(0,0,0,0);const end=new Date(start);end.setDate(start.getDate()+7);return d>=start&&d<end}
export function getQuestProgress(state){const defs=getQuestDefinitions(),date=todayKey();return [...defs.daily,...defs.weekly].map(q=>{const period=q.id.startsWith('daily')?date:`week-${weekKey()}`;const id=`${period}:${q.id}`;const progress=Math.min(q.goal,q.measure(state));return {...q,id,period,progress,done:progress>=q.goal,claimed:state.claimedQuestIds.includes(id)}})}
function weekKey(){const now=new Date(),d=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()));d.setUTCDate(d.getUTCDate()+4-(d.getUTCDay()||7));const yearStart=new Date(Date.UTC(d.getUTCFullYear(),0,1));const week=Math.ceil((((d-yearStart)/86400000)+1)/7);return `${d.getUTCFullYear()}-W${String(week).padStart(2,'0')}`}
export function claimQuest(state,id){const q=getQuestProgress(state).find(x=>x.id===id);if(!q||!q.done||q.claimed)return {ok:false,message:'Quest belum selesai atau sudah diklaim.'};state.claimedQuestIds.push(id);state.profile.xp+=q.xp;state.profile.coins+=q.coins;const milestones=grantMilestoneRewards(state);return {ok:true,quest:q,milestones}}
export const shopItems=[
{id:'avatar-fox',name:'Rubah Cerdas',category:'Avatar',icon:'🦊',desc:'Avatar rubah untuk profilmu.',price:0},
{id:'avatar-owl',name:'Burung Hantu',category:'Avatar',icon:'🦉',desc:'Simbol rasa ingin tahu.',price:120},
{id:'avatar-cat',name:'Kucing Ceria',category:'Avatar',icon:'🐱',desc:'Teman belajar yang ceria.',price:100},
{id:'avatar-robot',name:'Robot Pintar',category:'Avatar',icon:'🤖',desc:'Avatar teknologi futuristik.',price:180},
{id:'frame-basic',name:'Bingkai Klasik',category:'Bingkai',icon:'🟣',desc:'Bingkai profil dasar.',price:0},
{id:'frame-gold',name:'Bingkai Emas',category:'Bingkai',icon:'🟡',desc:'Tampilan profil istimewa.',price:250},
{id:'frame-mint',name:'Bingkai Mint',category:'Bingkai',icon:'🟢',desc:'Warna segar untuk profil.',price:180},
{id:'title-pemula',name:'Pemula',category:'Gelar',icon:'🌱',desc:'Gelar awal setiap pelajar.',price:0},
{id:'title-tekunn',name:'Tekun Belajar',category:'Gelar',icon:'📘',desc:'Gelar untuk pelajar konsisten.',price:150},
{id:'title-jenius',name:'Penjelajah Ilmu',category:'Gelar',icon:'✨',desc:'Gelar eksklusif Reward Shop.',price:300},
{id:'theme-sunset',name:'Tema Senja',category:'Tema Profil',icon:'🌇',desc:'Aksen hangat pada profil.',price:220},
{id:'accessory-glasses',name:'Kacamata Pintar',category:'Aksesori',icon:'🕶️',desc:'Aksesori gaya pelajar teknologi.',price:140},
{id:'sticker-star',name:'Dekorasi Bintang',category:'Dekorasi',icon:'⭐',desc:'Dekorasi profil berbentuk bintang.',price:80}
];
export function ensureSeason(state){const now=todayKey();if(now>state.season.end){const tier=getTier(state.season.xp),rewardCoins={Bronze:0,Silver:30,Gold:60,Platinum:100,Diamond:150}[tier]||0;const completed={name:state.season.name,xp:state.season.xp,end:state.season.end,tier,rewardCoins};state.profile.coins+=rewardCoins;state.season.history.push(completed);const start=new Date(`${state.season.end}T12:00:00`);start.setDate(start.getDate()+1);const end=new Date(start);end.setMonth(end.getMonth()+3);end.setDate(end.getDate()-1);state.season={name:`Season ${state.season.history.length+1} · Penjelajah Ilmu`,start:todayKey(start),end:todayKey(end),xp:0,history:state.season.history};return completed}return null}
export function getTier(xp){if(xp>=2500)return 'Diamond';if(xp>=1500)return 'Platinum';if(xp>=800)return 'Gold';if(xp>=300)return 'Silver';return 'Bronze'}
