import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {chromium} from 'playwright-core';
const server=spawn(process.execPath,['server.cjs'],{stdio:'inherit'});let browser;
try{
 for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:8081/')).ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(m.type()==='warning')console.log(m.text())});
 await page.goto('http://127.0.0.1:8081/',{waitUntil:'domcontentloaded'});await page.waitForSelector('#loading',{state:'hidden',timeout:45000});await page.waitForFunction(()=>document.body.dataset.astronaut==='loaded'&&document.body.dataset.lander==='loaded',{},{timeout:45000});
 fs.mkdirSync('browser-screenshots',{recursive:true});await page.screenshot({path:'browser-screenshots/01-solar-overview.png'});assert.equal(await page.locator('#panel').isVisible(),false);
 await page.locator('#dockActions').getByRole('button',{name:'เลือกการทดลอง',exact:true}).click();const controls=page.locator('#controls');for(const title of ['ปล่อยลูกบอล','กระโดด','ชั่งน้ำหนัก','วงโคจร','หลุมดำ'])assert.equal(await controls.getByRole('button',{name:title,exact:true}).count(),1);
 await controls.getByRole('button',{name:'ปล่อยลูกบอล',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#dockTitle').textContent==='ปล่อยลูกบอล');await page.screenshot({path:'browser-screenshots/02-drop.png'});await page.locator('#dockActions').getByRole('button',{name:'เริ่มทดลอง',exact:true}).click();await page.locator('#dockActions').getByRole('button',{name:'ทดลองอีกครั้ง',exact:true}).waitFor({timeout:30000});await page.locator('#dockActions').getByRole('button',{name:'กลับระบบสุริยะ',exact:true}).click();
 await page.locator('#dockActions').getByRole('button',{name:'เลือกการทดลอง',exact:true}).click();await controls.getByRole('button',{name:'กระโดด',exact:true}).click();await page.screenshot({path:'browser-screenshots/03-astronaut.png'});await page.locator('#dockActions').getByRole('button',{name:'กลับระบบสุริยะ',exact:true}).click();
 await page.locator('#dockActions').getByRole('button',{name:'เลือกการทดลอง',exact:true}).click();await controls.getByRole('button',{name:'วงโคจร',exact:true}).click();await controls.getByRole('button',{name:'พอดี',exact:true}).click();await page.screenshot({path:'browser-screenshots/04-orbit.png'});await controls.getByRole('button',{name:'กลับระบบสุริยะ',exact:true}).click();await page.locator('#preview').click();await page.keyboard.press('m');await page.screenshot({path:'browser-screenshots/05-vr-preview.png'});assert.deepEqual(errors,[]);console.log('Browser WebGL, model loading, navigation and VR preview passed');
}finally{await browser?.close();server.kill()}
