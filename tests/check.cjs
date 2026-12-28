const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const code = fs.readFileSync('js/main.js','utf8');
const html = fs.readFileSync('index.html','utf8');
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
for (const [,path] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
  if (path.startsWith('#')) assert(ids.includes(path.slice(1)));
  else if (!path.startsWith('https:')) assert(fs.existsSync(path.split("?")[0]),path);
}
const context = vm.createContext({});
vm.runInContext(code,context);
for(let i=0;i<=100;i++){
  const a=context.distribution(i/100);
  assert.equal(a.length,9);
  assert(a.every(n=>n>=0&&n<=1));
  assert(Math.abs(a.reduce((x,y)=>x+y)-1)<1e-12);
  assert(Math.abs(a.reduce((x,y,k)=>x+k*y,0)-8*i/100)<1e-12);
}
assert.equal(context.distribution(.5)[4],70/256);
assert.equal(context.distribution(0)[0],1);
assert.equal(context.distribution(1)[8],1);

const path = require('node:path');
const routes = ['index.html', ...['data','research','trading','labs','about'].map(s=>s+'/index.html')];
const titles = new Set();
for (const file of [...routes, '404.html']) {
  const page = fs.readFileSync(file,'utf8');
  assert(!/[\uFFFD\u001a]/.test(page));
  assert(page.includes('name="description"'));
  titles.add(page.match(/<title>(.+?)<\/title>/)[1]);
  const resolve = url => path.posix.normalize(url.startsWith('/') ? url.slice(1) : path.posix.join(path.dirname(file),url)) || 'index.html';
  assert(page.includes('assets/branding/wordmark.svg'));
  assert(page.includes('css/base.css?v=065') && page.includes('js/main.js?v=065'));
  assert(!/<\/span>[A-Za-z]/.test(page));
  const nav = page.match(/<nav[\s\S]*?<\/nav>/)[0];
  const links = [...nav.matchAll(/href="([^"]+)"([^>]*)>/g)];
  assert.deepEqual(links.map(m=>resolve(m[1])), routes.slice(1));
  assert.deepEqual(links.filter(m=>m[2].includes('aria-current')).map(m=>resolve(m[1])),routes.slice(1).includes(file)?[file]:[]);
  for (const [,url] of page.matchAll(/ (?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('#')) assert(page.includes('id="'+url.slice(1)+'"'));
    else if (!url.startsWith('https:')) assert(fs.existsSync(resolve(url.split("?")[0])),file+' '+url);
  }
  if(file.includes('/') && file!=='about/index.html') assert.equal((page.match(/<details>/g)||[]).length,5);
}
assert.equal(titles.size,7);
console.log('PASS: 7 pages, navigation and assets, 20 topics, 101 probability distributions');
