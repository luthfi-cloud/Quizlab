const KEY='quizlab-v5-data';
export const SCHEMA_VERSION=1;

export function todayKey(date=new Date()){
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}

function defaultState(){
  return {
    schemaVersion:SCHEMA_VERSION,
    profile:{name:'Pelajar',avatar:'🦊',frame:'basic',title:'Pemula',level:1,xp:0,coins:100},
    settings:{theme:'light',sound:false,reduceMotion:false},
    history:[],materialCompleted:[],bookmarks:[],achievements:[],milestoneClaims:[],
    claimedQuestIds:[],streak:{current:0,best:0,lastDate:null,activeDates:[]},
    season:{name:'Season 1 · Penjelajah Ilmu',start:'2026-12-01',end:'2027-02-28',xp:0,history:[]},
    skills:{},materialActivity:[],shop:{owned:['avatar-fox','title-pemula'],equipped:{avatar:'avatar-fox',frame:'frame-basic',title:'title-pemula',theme:null,decoration:null,accessory:null}},
    rewardLedger:[],flashcards:{},activeQuiz:null,createdAt:new Date().toISOString()
  };
}

function mergeSafe(base,input){
  if(!input||typeof input!=='object'||Array.isArray(input))return base;
  const out={...base};
  for(const [key,value] of Object.entries(input)){
    if(value&&typeof value==='object'&&!Array.isArray(value)&&base[key]&&typeof base[key]==='object'&&!Array.isArray(base[key]))out[key]=mergeSafe(base[key],value);
    else if(key in base)out[key]=value;
  }
  return out;
}
function isObject(value){return value!==null&&typeof value==='object'&&!Array.isArray(value)}
function isInt(value,min=0,max=Number.MAX_SAFE_INTEGER){return Number.isInteger(value)&&value>=min&&value<=max}
function isText(value,max=500){return typeof value==='string'&&value.length<=max}
function isDateKey(value){return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(new Date(`${value}T12:00:00`).getTime())}
function validateAnswer(value){
  if(value===null||value===undefined)return null;
  if(typeof value==='string'){if(value.length>500)throw new Error('Teks jawaban backup terlalu panjang.');return value}
  if(isObject(value)){
    const out={};
    for(const [key,item] of Object.entries(value)){
      if(!isText(key,160)||!isText(item,200))throw new Error('Pasangan jawaban pada backup tidak valid.');
      out[key]=item;
    }
    return out;
  }
  throw new Error('Tipe jawaban pada backup tidak valid.');
}
function validateHistoryRow(row,index){
  if(!isObject(row))throw new Error(`Riwayat ke-${index+1} tidak valid.`);
  if(!isText(row.id,120)||!isText(row.name,140)||!isText(row.subject,60)||!isInt(row.grade,1,6)||!isDateKey(row.date))throw new Error(`Identitas riwayat ke-${index+1} tidak valid.`);
  if(!isInt(row.score,0,100)||!isInt(row.total,1,30)||!isInt(row.correct,0,row.total)||!isInt(row.wrong,0,row.total)||row.correct+row.wrong!==row.total)throw new Error(`Nilai riwayat ke-${index+1} tidak valid.`);
  if(!isInt(row.duration,0,86400)||!Array.isArray(row.details)||row.details.length!==row.total||row.details.length>30)throw new Error(`Detail riwayat ke-${index+1} tidak valid.`);
  const details=row.details.map((d,j)=>{
    if(!isObject(d)||!isText(d.id,120)||!isText(d.topic,100)||!['mcq','truefalse','matching'].includes(d.type)||!isText(d.prompt,500)||!isText(d.correctAnswer,500)||!isText(d.explanation,700)||typeof d.correct!=='boolean')throw new Error(`Detail soal ke-${j+1} pada riwayat ke-${index+1} tidak valid.`);
    return {...d,answer:validateAnswer(d.answer)};
  });
  if(row.questionIds!==undefined&&(!Array.isArray(row.questionIds)||row.questionIds.length>30||!row.questionIds.every(x=>isText(x,120))))throw new Error(`Daftar ID soal pada riwayat ke-${index+1} tidak valid.`);
  if(row.xpEarned!==undefined&&!isInt(row.xpEarned,0,10000))throw new Error(`XP riwayat ke-${index+1} tidak valid.`);
  if(row.coinsEarned!==undefined&&!isInt(row.coinsEarned,0,10000))throw new Error(`Koin riwayat ke-${index+1} tidak valid.`);
  return {...row,details};
}

export function validateState(raw){
  if(!isObject(raw))throw new Error('Data backup harus berupa objek JSON.');
  if(raw.schemaVersion!==SCHEMA_VERSION)throw new Error(`Versi backup tidak cocok. Diperlukan schemaVersion ${SCHEMA_VERSION}.`);
  if(!isObject(raw.profile)||!Array.isArray(raw.history)||!Array.isArray(raw.achievements))throw new Error('Struktur backup tidak lengkap atau tidak valid.');
  if(raw.history.length>50000)throw new Error('Jumlah riwayat pada backup terlalu besar.');
  if(raw.activeQuiz!==null&&raw.activeQuiz!==undefined&&(!isObject(raw.activeQuiz)||!Array.isArray(raw.activeQuiz.questions)||raw.activeQuiz.questions.length<1||raw.activeQuiz.questions.length>30))throw new Error('Data kuis aktif pada backup tidak valid.');
  const state=mergeSafe(defaultState(),raw);
  if(!isText(state.profile.name,28)||state.profile.name.trim().length<2)throw new Error('Nama profil pada backup tidak valid.');
  if(!isText(state.profile.title,50)||!isText(state.profile.avatar,30))throw new Error('Data profil pada backup tidak valid.');
  if(!isInt(state.profile.xp,0,100000000)||!isInt(state.profile.coins,0,100000000)||!isInt(state.profile.level,1,10000))throw new Error('XP, level, atau koin pada backup tidak valid.');
  if(!['light','dark'].includes(state.settings.theme))throw new Error('Tema pada backup tidak valid.');
  state.history=state.history.map(validateHistoryRow);
  for(const key of ['materialCompleted','bookmarks','achievements','claimedQuestIds','rewardLedger'])if(!Array.isArray(state[key])||state[key].length>50000||!state[key].every(x=>isText(x,160)))throw new Error(`Daftar ${key} pada backup tidak valid.`);
  if(!Array.isArray(state.milestoneClaims)||!state.milestoneClaims.every(x=>isInt(x,1,100)))throw new Error('Daftar milestone pada backup tidak valid.');
  if(!isObject(state.streak)||!isInt(state.streak.current,0,100000)||!isInt(state.streak.best,0,100000)||!Array.isArray(state.streak.activeDates)||!state.streak.activeDates.every(isDateKey))throw new Error('Data streak pada backup tidak valid.');
  if(!isObject(state.season)||!isText(state.season.name,80)||!isDateKey(state.season.start)||!isDateKey(state.season.end)||!isInt(state.season.xp,0,100000000)||!Array.isArray(state.season.history))throw new Error('Data season pada backup tidak valid.');
  if(!isObject(state.shop)||!Array.isArray(state.shop.owned)||!isObject(state.shop.equipped))throw new Error('Data Reward Shop pada backup tidak valid.');
  if(!isObject(state.flashcards)||!Array.isArray(state.materialActivity))throw new Error('Data flashcard atau aktivitas materi tidak valid.');
  return state;
}

export function loadState(){
  try{
    const raw=localStorage.getItem(KEY);
    if(!raw)return defaultState();
    return validateState(JSON.parse(raw));
  }catch(error){
    console.error('QuizLab storage read/validation error:',error);
    return defaultState();
  }
}
export function saveState(state){
  try{state.schemaVersion=SCHEMA_VERSION;localStorage.setItem(KEY,JSON.stringify(state));return true}
  catch(error){console.error('QuizLab storage write error:',error);return false}
}
export function resetState(){localStorage.removeItem(KEY);return defaultState()}
export function exportState(state){return JSON.stringify(state,null,2)}
export function getStorageKey(){return KEY}
