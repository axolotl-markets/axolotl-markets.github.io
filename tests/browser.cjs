const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const {spawn} = require('node:child_process');
const server = spawn('python3',['-m','http.server','8100','--bind','127.0.0.1','--directory','_site']);
const base = 'http://127.0.0.1:8100/';
async function check() {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const errors = [];
    for (const width of [320,390,801,1440]) {
      const page = await browser.newPage({viewport:{width,height:850}});
      page.setDefaultTimeout(5000);
      page.on('pageerror', e=>errors.push(e.message));
      for (const route of ['index.html','data/','research/','trading/','labs/','about/','404.html']) {
        const response = await page.goto(base+route);
        assert(response.ok(), route);
        const status = await page.evaluate(()=>({
          fits:document.documentElement.scrollWidth<=innerWidth,
          images:[...document.images].every(i=>i.naturalWidth>0),
          header:document.querySelector('header').offsetHeight
        }));
        assert(status.fits && status.images && status.header<110, JSON.stringify({width,route,status}));
        if(width<=800) await page.getByRole('button',{name:'Menu'}).click();
        assert(await page.locator('nav').isVisible());
        if(route.endsWith('/')){
          const selected=page.locator('nav [aria-current] span');
          assert(await selected.evaluate(el=>getComputedStyle(el,'::after').backgroundImage!=='none'));
        }
        if(route==='index.html'){
          await page.getByRole('button',{name:'Pause stars'}).click();
          await page.getByRole('button',{name:'Play stars'}).click();
          await page.locator('#odds').press('End');
          assert.equal(await page.locator('#value').innerText(),'100%');
        }
      }
      await page.locator('.brand').click();
      assert.equal(page.url(),base+'index.html');
      await page.close();
      console.log('Passed at',width);
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
}
check().finally(()=>server.kill()).catch(e=>{console.error(e);process.exitCode=1});
