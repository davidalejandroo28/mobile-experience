const KEY = 'w2form';
const steps = [
  'index.html','employee.html','employer.html','income.html','state.html','review.html'
];
function read(){ try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}} }
function write(data){ localStorage.setItem(KEY, JSON.stringify(Object.assign(read(), data))); }
function go(to){ window.location.href = to; }
function next(cur){ const i = steps.indexOf(cur); if(i>=0 && i<steps.length-1) go(steps[i+1]); }
function prev(cur){ const i = steps.indexOf(cur); if(i>0) go(steps[i-1]); }
function numOk(v){ return /^\d+(?:\.\d{1,2})?$/.test(String(v).trim()); }
function showErr(id, ok){ const el = document.getElementById(id); el.hidden = ok; return ok; }
