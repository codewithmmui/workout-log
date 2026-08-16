const key = 'workout-log-entries';
let entries = JSON.parse(localStorage.getItem(key) || '[]');
const list = document.querySelector('#list');
function render() { list.innerHTML = entries.map((x,i) => `<li data-i="${i}">${x}</li>`).join(''); localStorage.setItem(key, JSON.stringify(entries)); }
document.querySelector('#form').addEventListener('submit', e => { e.preventDefault(); entries.unshift(document.querySelector('#entry').value.trim()); e.target.reset(); render(); });
list.addEventListener('click', e => { if(e.target.matches('li')) { entries.splice(Number(e.target.dataset.i),1); render(); } });
document.querySelector('#clear').addEventListener('click', () => { entries=[]; render(); });
render();
