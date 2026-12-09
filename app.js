/* DBP quiz: shared storage + helpers. Data files set window.DBP_QUIZ[no]; data/manifest.js sets window.DBP_MANIFEST. */
const STORE_KEY = "dbp_quiz_v1";
const SEC_NAMES = {S1:"S1 コード開発",S2:"S2 取り込み",S3:"S3 データ操作",S4:"S4 監視",S5:"S5 コストと性能",S6:"S6 セキュリティ",S7:"S7 ガバナンス",S8:"S8 デバッグ・デプロイ",S9:"S9 モデリング",ALL:"全体・基礎"};
const SEC_WEIGHT = {S1:23,S2:12,S3:12,S4:10,S5:15,S6:8,S7:5,S8:10,S9:5,ALL:"-"};

function loadStore(){ try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {attempts:[]}; } catch(e){ return {attempts:[]}; } }
function saveStore(s){ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function rich(s){ return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
function fmtDate(ts){ const d = new Date(ts); return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`; }
function pct(c, t){ return t ? Math.round(c * 100 / t) : null; }
function badge(p){ if (p === null) return '<span class="badge">未回答</span>'; const k = p >= 80 ? "good" : p >= 60 ? "mid" : "bad"; return `<span class="badge ${k}">${p}%</span>`; }

function loadScripts(paths){
  return Promise.all(paths.map(p => new Promise(res => { const s = document.createElement("script"); s.src = p; s.onload = res; s.onerror = res; document.head.appendChild(s); })));
}
function allNos(){ return (window.DBP_MANIFEST || []).map(m => m.no); }
function loadAllData(){ return loadScripts(allNos().map(n => `data/no${n}.js`)); }
function questionIndex(){ const idx = {}; Object.values(window.DBP_QUIZ || {}).forEach(set => set.questions.forEach(q => { idx[q.id] = Object.assign({set: set.no}, q); })); return idx; }

/* latest answer per question id */
function latestAnswers(store){
  const last = {};
  store.attempts.forEach(a => a.items.forEach(it => { last[it.qid] = it; }));
  return last;
}
