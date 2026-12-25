// Dependency-free regression checks for the original public and staff logic.
// Uses a minimal DOM mock; does not verify pixels or browser-origin persistence.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const file = process.argv[2] || path.join(__dirname, 'app.js');
const raw = fs.readFileSync(file, 'utf8');
const code = file.endsWith('.html') ? raw.match(/<script>\s*([\s\S]*?)<\/script>/)[1] : raw;
const elements = {};
const storage = new Map();
const handlers = {};
const doc = {
  querySelector(selector) {
    if (!elements[selector]) elements[selector] = {
      innerHTML: '', textContent: '', open: false,
      showModal(){ this.open=true }, close(){this.open=false},
      classList:{add(){},remove(){},toggle(){return true}},setAttribute(){},
      scrollIntoView(){}
    };
    return elements[selector];
  },
  documentElement:{lang:'en'},
  addEventListener(kind, fn){handlers[kind]=fn},
  getElementById(){return null}
};
const ctx=vm.createContext({
  document:doc, window:{scrollTo(){}, scrollY:0, print(){}},
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
  FormData:class {constructor(form){return Object.entries(form.values)}},
  setTimeout:()=>0,clearTimeout(){},matchMedia:()=>({matches:true}),console
});
vm.runInContext(code,ctx);
const evaluate=s=>vm.runInContext(s,ctx);
const app=elements['#app'];
const modal=elements['#modal'];
const click=(act,more={})=>handlers.click({target:{closest:()=>({dataset:{act,...more}})}});
const submit=(form,values,extra={})=>handlers.submit({target:{dataset:{form,...extra},values},preventDefault(){}});
const db=()=>JSON.parse(storage.get('verma-demo-v1'));
const view=name=>handlers.click({target:{closest:()=>({dataset:{view:name}})}});
assert.equal((app.innerHTML.match(/<img src=/g)||[]).length,13);
assert.equal((app.innerHTML.match(/<figure>/g)||[]).length,4);
assert.equal((app.innerHTML.match(/class="doctor-photo"/g)||[]).length,8);
assert.equal((app.innerHTML.match(/AI illustration · Not actual photo/g)||[]).length,8);
const publicDoctorPhotos=[...app.innerHTML.matchAll(/<img src="([^"]+)" width="90" height="112" class="doctor-photo"/g)].map(m=>m[1]);
assert.equal(new Set(publicDoctorPhotos).size,8);
for(let i=1;i<=8;i++){
  const id='d'+i;
  const card=[...app.innerHTML.matchAll(/<article class="doc">([\s\S]*?)<\/article>/g)][i-1][1];
  assert(card.includes('data-doctor="'+id+'"'));
  if(!file.endsWith('.html')) assert(card.includes('assets/doctor-'+id+'.webp'));
}

assert.match(app.innerHTML,/AI-generated concept · Not an actual photo/);
assert.match(app.innerHTML,/not photographs of its actual facilities/);
click('language');
assert.equal(doc.documentElement.lang,'hi');
assert.match(app.innerHTML,/वास्तविक फोटो नहीं/);
assert.equal((app.innerHTML.match(/एआई चित्र · वास्तविक फोटो नहीं/g)||[]).length,8);
click('language');
assert.equal(doc.documentElement.lang,'en');
click('book');
assert.match(modal.innerHTML,/Request an appointment/);
submit('book',{name:'QA Fictional Patient',doctor:'d1',date:evaluate('today()'),slot:'10:00 AM'});
let ap=db().appointments.find(a=>a.name==='QA Fictional Patient');
assert.equal(ap.status,'Pending');
assert.match(modal.innerHTML,/Demo request received/);
click('roles');click('role',{role:'Reception'});
view('Appointments');
assert.match(app.innerHTML,/QA Fictional Patient/);
click('confirm',{id:ap.id});
assert.equal(db().appointments.find(a=>a.id===ap.id).status,'Confirmed');
click('checkin',{id:ap.id});
assert.match(modal.innerHTML,/Check in patient/);
submit('patient',{name:'QA Fictional Patient',age:'30',gender:'Female'},{id:ap.id});
ap=db().appointments.find(a=>a.id===ap.id);
assert.equal(ap.status,'Waiting');
assert(db().patients.some(p=>p.id===ap.patientId));
click('roles');click('role',{role:'Doctor'});
view('OPD queue');
click('consult',{id:ap.id});
assert.match(modal.innerHTML,/Sample consultation/);
submit('consult',{notes:'Fictional QA note',instructions:'Sample only'},{id:ap.id});
assert.equal(db().appointments.find(a=>a.id===ap.id).status,'Completed');
const visit=db().visits.find(v=>v.appointmentId===ap.id);
assert.equal(visit.notes,'Fictional QA note');
view('Consultations');
click('visit-detail',{id:visit.id});
assert.match(modal.innerHTML,/Fictional QA note/);
click('close');
click('roles');click('role',{role:'Admin'});
view('Billing');
click('add-bill');
submit('bill',{patientId:ap.patientId,description:'QA fictional charge',amount:'325.50',paid:'no'});
const bill=db().bills.find(b=>b.description==='QA fictional charge');
assert.equal(bill.amount,325.5);
assert.equal(bill.paid,false);
click('pay',{id:bill.id});
assert.equal(db().bills.find(b=>b.id===bill.id).paid,true);
click('bill-detail',{id:bill.id});
assert.match(modal.innerHTML,/325\.50/);
click('close');
view('Patients');
assert.match(app.innerHTML,/QA Fictional Patient/);
handlers.input({target:{id:'search',value:'QA Fictional Patient'}});
assert.match(elements['#results'].innerHTML,/QA Fictional Patient/);
assert.doesNotMatch(elements['#results'].innerHTML,/Demo Patient A/);
click('reset');click('reset-confirm');
assert.equal(db().patients.length,3);
assert.equal(db().visits.length,0);
assert.equal(db().bills.length,1);
console.log('PASS: '+path.basename(file)+' — five disclosed facility visuals, eight distinct disclosed doctor portraits, Hindi toggle, appointment, reception confirmation, patient registration/check-in, consultation, billing, payment, invoice, search, and reset.');
