/* ── helpers ── */
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
const lcm=(a,b)=>a*b/gcd(a,b);
const fmt=n=>Math.round(n).toLocaleString('th-TH');
const cdp=s=>{const p=String(s).indexOf('.');return p<0?0:String(s).length-p-1};
const el=id=>document.getElementById(id);

/* ── topics ── */
const T=[
  {id:'t1',label:'① จำนวนนับ',icon:'🔢',color:'#4f8ef7',
   slides:['s1_0','s1_1','s1_2','s1_3','s1_4','s1_5','s1_6','s1_q']},
  {id:'t2',label:'② เศษส่วน',icon:'➗',color:'#22c55e',
   slides:['s2_0','s2_1','s2_2','s2_3','s2_4','s2_q']},
  {id:'t3',label:'③ ทศนิยม',icon:'📌',color:'#f59e0b',
   slides:['s3_0','s3_1','s3_2','s3_3','s3_4','s3_q']},
  {id:'t4',label:'④ อัตราส่วน',icon:'⚖️',color:'#a855f7',
   slides:['s4_0','s4_1','s4_2','s4_3','s4_4','s4_q']},
  {id:'t5',label:'⑤ ร้อยละ',icon:'💯',color:'#ef4444',
   slides:['s5_0','s5_1','s5_2','s5_3','s5_4','s5_5','s5_q']},
];
let curT=0,curS=0;

/* ── quiz engine ── */
let QS={s:0,t:0,dots:[],cur:null,done:false,bank:[]};
function initQ(b){QS={s:0,t:0,dots:[],cur:null,done:false,bank:b};nQ();}
function nQ(){
  QS.done=false;QS.cur=QS.bank[Math.floor(Math.random()*QS.bank.length)];
  ['qsc','qdots','qtxt','qopts','qfb'].forEach(id=>{const e=el(id);if(!e)return;
    if(id==='qsc')e.textContent=`${QS.s}/${QS.t}`;
    else if(id==='qdots')e.innerHTML=QS.dots.slice(-8).map(d=>`<span class="qdot ${d?'ok':'no'}"></span>`).join('');
    else if(id==='qtxt')e.innerHTML=QS.cur.q;
    else if(id==='qopts')e.innerHTML=QS.cur.opts.map((o,i)=>`<button class="qopt" onclick="ansQ(${i})">${o}</button>`).join('');
    else{e.className='quiz-fb empty';e.textContent='👆 เลือกคำตอบที่คิดว่าถูก';}
  });
}
function ansQ(i){
  if(QS.done)return;QS.done=true;QS.t++;
  const opts=document.querySelectorAll('#qopts .qopt');
  const ok=i===QS.cur.ans;
  if(ok){opts[i].classList.add('correct');QS.s++;}
  else{opts[i].classList.add('wrong');opts[QS.cur.ans].classList.add('correct');}
  QS.dots.push(ok);
  const sc=el('qsc');if(sc)sc.textContent=`${QS.s}/${QS.t}`;
  const dt=el('qdots');if(dt)dt.innerHTML=QS.dots.slice(-8).map(d=>`<span class="qdot ${d?'ok':'no'}"></span>`).join('');
  const fb=el('qfb');if(fb){fb.className=`quiz-fb ${ok?'ok':'no'}`;fb.innerHTML=ok?`✅ ถูกต้อง! — ${QS.cur.exp}`:`❌ ยังไม่ถูก — ${QS.cur.exp}`;}
}
function mkQ(){
  return`<div class="quiz-box">
    <div class="score-row">
      <div class="score-pill">คะแนน: <span id="qsc">0/0</span></div>
      <div id="qdots" style="display:flex;gap:4px"></div>
      <button class="btn-s" onclick="nQ()" style="margin-left:auto;font-size:12px;padding:5px 14px">คำถามใหม่ 🎲</button>
    </div>
    <div class="quiz-q" id="qtxt"></div>
    <div class="quiz-opts" id="qopts"></div>
    <div class="quiz-fb empty" id="qfb">👆 เลือกคำตอบที่คิดว่าถูก</div>
  </div>`;
}

/* ── builders ── */
const SH=(icon,t,s)=>
  `<div class="sec-head"><div class="sec-icon">${icon}</div><div><div class="sec-title">${t}</div><div class="sec-sub">${s}</div></div></div>`;
const IC=(label,text)=>`<div class="mc"><div class="mt">${label}</div><div class="mx">${text}</div></div>`;
function SL(n,lbl,body,box='',boxCls=''){
  const cls=n==='✓'?'ok':n==='💡'?'key':'num';
  return `<div class="step">
    <div class="step-icon ${cls}">${n}</div>
    <div class="step-content">
      <div class="step-label">${lbl}</div>
      <div class="step-text">${body}</div>
      ${box?`<div class="step-box${boxCls?' '+boxCls:''}">${box}</div>`:''}
    </div>
  </div>`;
}
function PC(id,num,badge,q,steps){
  return `<div class="prob-card">
    <div class="prob-header" onclick="tP('${id}')">
      <div class="prob-num">${num}</div>
      <div class="prob-q">${q}</div>
      <div class="prob-badge">${badge}</div>
      <div class="chevron" id="chv_${id}">▶</div>
    </div>
    <div class="prob-body" id="pb_${id}">${steps}</div>
  </div>`;
}
function tP(id){
  const b=el('pb_'+id),c=el('chv_'+id);if(!b||!c)return;
  const open=b.classList.contains('show');
  b.classList.toggle('show',!open);c.classList.toggle('open',!open);
}

/* ══════════════════════════════
   T1 — จำนวนนับ
══════════════════════════════ */
const R={};
const pL=['ล้าน','แสน','หมื่น','พัน','ร้อย','สิบ','หน่วย'];
const pC=['#4f8ef7','#4f8ef7','#3b7ee0','#6b7a8d','#88929a','#a0a8b0','#b0b8be'];
let pD=[3,4,5,6,7,8,9];

/* ── Slide 0: ภาพรวม + สถานการณ์จริง ── */
R.s1_0=()=>`
${SH('🔢','จำนวนนับ > 100,000','ตัวเลขเหล่านี้อยู่รอบตัวเราทุกวัน!')}

<div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:rgba(255,255,255,.4);margin-bottom:10px;letter-spacing:.5px">📍 ตัวเลขจริงในประเทศไทย</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
  ${[
    ['🏙️','ประชากรกรุงเทพฯ','10,539,415','คน','มากกว่า 10 ล้าน!','#4f8ef7'],
    ['✈️','ผู้โดยสารสุวรรณภูมิ/ปี','60,860,000','คน','เกือบทั้งประเทศ/ปี','#22c55e'],
    ['🚗','รถยนต์จดทะเบียนในไทย','21,600,000','คัน','1 ใน 3 คนมีรถ','#f59e0b'],
    ['📱','ผู้ใช้สมาร์ทโฟนในไทย','61,210,000','คน','90% ของประชากร','#a855f7'],
    ['🏫','นักเรียนทั่วประเทศ','8,200,000','คน','รวมทุกระดับชั้น','#ef4444'],
    ['🏥','โรงพยาบาล/คลินิกในไทย','130,000','แห่ง','ครอบคลุมทุกจังหวัด','#22c55e'],
  ].map(([e,l,v,u,note,c])=>`
  <div style="background:rgba(255,255,255,.04);border-radius:14px;padding:14px 16px;border:1px solid ${c}25;display:flex;gap:12px;align-items:center">
    <div style="font-size:28px;flex-shrink:0">${e}</div>
    <div style="flex:1;min-width:0">
      <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(16px,2.2vw,22px);font-weight:600;color:${c};line-height:1.1">${v}</div>
      <div style="font-size:11px;color:rgba(255,255,255,.5);margin-top:2px">${u} — ${l}</div>
      <div style="font-size:10px;color:${c};margin-top:3px;font-weight:600;opacity:.7">${note}</div>
    </div>
  </div>`).join('')}
</div>

<div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:rgba(255,255,255,.4);margin-bottom:10px;letter-spacing:.5px">💰 ราคาสินค้าและค่าใช้จ่ายที่พบในชีวิตจริง</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">
  ${[
    ['🏠','บ้านในกรุงเทพฯ','2,500,000–8,000,000 บาท'],
    ['🚗','รถยนต์ใหม่','400,000–1,500,000 บาท'],
    ['💊','ค่ารักษาพยาบาล/ปี','120,000–500,000 บาท'],
    ['🎓','ค่าเล่าเรียนมหาวิทยาลัย','100,000–800,000 บาท'],
  ].map(([e,l,v])=>`
  <div style="background:rgba(255,255,255,.04);border-radius:12px;padding:12px;border:1px solid rgba(255,255,255,.07);text-align:center">
    <div style="font-size:22px;margin-bottom:5px">${e}</div>
    <div style="font-size:10px;color:rgba(255,255,255,.45);margin-bottom:4px">${l}</div>
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:11px;font-weight:600;color:#4f8ef7;line-height:1.4">${v}</div>
  </div>`).join('')}
</div>

<div class="g2" style="margin-bottom:14px">
  ${IC('📌 เนื้อหาในหัวข้อนี้','✔ ค่าประจำหลัก หลักแสน–ล้าน<br>✔ การบวก (มีทด) — ดูทีละหลัก<br>✔ การลบ (มีการยืม)<br>✔ การคูณ 1–2 หลัก<br>✔ การหารยาว พร้อมตรวจสอบ<br>✔ โจทย์สถานการณ์จริง 5 เรื่อง')}
  <div class="mc">
    <div class="mt">🔑 กฎที่ต้องจำ</div>
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px">
      ${[['แต่ละหลักมีค่า','10 เท่า ของหลักขวา','#4f8ef7'],['บวก/ลบ','จากขวาไปซ้าย','#22c55e'],['คูณด้วย 10','เติม 0 ข้างหลัง','#f59e0b'],['ตรวจสอบหาร','ผลหาร × ตัวหาร + เศษ = ตัวตั้ง','#a855f7']].map(([k,v,c])=>`
      <div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.04);border-radius:9px;padding:9px 12px;border-left:3px solid ${c}">
        <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;font-weight:600;color:${c};min-width:90px">${k}</div>
        <div style="font-size:13px;color:rgba(255,255,255,.65)">${v}</div>
      </div>`).join('')}
    </div>
  </div>
</div>
<div class="mc">
  <div class="mt">ตารางค่าประจำหลัก — ตัวเลข 3,456,789</div>
  <div style="overflow-x:auto;margin-top:8px">
    <table class="tbl">
      <tr>
        <th>หลัก</th>
        <th style="color:#4f8ef7;background:rgba(79,142,247,.15)">ล้าน</th>
        <th style="color:#4f8ef7;background:rgba(79,142,247,.1)">แสน</th>
        <th style="color:#4f8ef7;background:rgba(79,142,247,.06)">หมื่น</th>
        <th>พัน</th><th>ร้อย</th><th>สิบ</th><th>หน่วย</th>
      </tr>
      <tr>
        <td style="color:rgba(255,255,255,.4)">ค่า</td>
        <td style="color:#4f8ef7;font-weight:700">1,000,000</td>
        <td style="color:#4f8ef7;font-weight:700">100,000</td>
        <td style="color:#4f8ef7;font-weight:700">10,000</td>
        <td>1,000</td><td>100</td><td>10</td><td>1</td>
      </tr>
      <tr>
        <td style="color:rgba(255,255,255,.4)">ตัวเลข</td>
        <td style="color:#4f8ef7;font-weight:700;font-size:1.2em">3</td>
        <td style="color:#4f8ef7;font-weight:700;font-size:1.2em">4</td>
        <td style="font-size:1.2em">5</td>
        <td>6</td><td>7</td><td>8</td><td>9</td>
      </tr>
      <tr>
        <td style="color:rgba(255,255,255,.4)">ค่าจริง</td>
        <td style="color:#4f8ef7;font-size:.95em">3,000,000</td>
        <td style="color:#4f8ef7;font-size:.95em">400,000</td>
        <td style="font-size:.95em">50,000</td>
        <td style="font-size:.95em">6,000</td>
        <td style="font-size:.95em">700</td>
        <td style="font-size:.95em">80</td>
        <td style="font-size:.95em">9</td>
      </tr>
    </table>
  </div>
  <div class="info-box" style="margin-top:10px;font-size:14px">
    3,456,789 = 3,000,000 + 400,000 + 50,000 + 6,000 + 700 + 80 + 9
  </div>
</div>`;

/* ── Slide 1: ค่าประจำหลักแบบโต้ตอบ + แอนิเมชัน 10 เท่า ── */
R.s1_1=()=>`
${SH('🔢','ค่าประจำหลัก (โต้ตอบ)','กดที่ช่องตัวเลขเพื่อเปลี่ยนค่า')}
<div class="mc" style="margin-bottom:14px">
  <div class="place-row" id="pb_row"></div>
  <div style="text-align:center;margin-top:4px">
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(30px,5vw,50px);font-weight:600;color:#4f8ef7;transition:all .3s" id="pb_n"></div>
    <div style="font-size:13px;color:rgba(255,255,255,.4);margin-top:5px" id="pb_e"></div>
  </div>
  <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
    <button class="btn-p" onclick="pD=[0,0,0,0,0,0,0];rPB()">รีเซ็ต</button>
    <button class="btn-s" onclick="pD=Array.from({length:7},()=>Math.floor(Math.random()*10));rPB()">สุ่ม 🎲</button>
    <button class="btn-s" onclick="pD=[1,0,0,0,0,0,0];rPB()">ล้าน</button>
    <button class="btn-s" onclick="pD=[0,1,0,0,0,0,0];rPB()">แสน</button>
    <button class="btn-s" onclick="pD=[0,0,1,0,0,0,0];rPB()">หมื่น</button>
  </div>
</div>
<div class="info-box" id="pb_h">💡 กดช่องสีเพื่อเพิ่มค่า — หลักซ้ายมีค่ามากกว่าหลักขวา 10 เท่าเสมอ</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px">
  ${[['1 หลักแสน','= 100,000','= 10 × หมื่น'],['1 หลักล้าน','= 1,000,000','= 10 × แสน'],['5 หลักแสน','= 500,000','= 5 × 100,000']].map(([t,v,s])=>`
  <div class="mc" style="text-align:center">
    <div style="font-size:12px;color:rgba(255,255,255,.4);margin-bottom:3px">${t}</div>
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:18px;font-weight:600;color:#4f8ef7">${v}</div>
    <div style="font-size:11px;color:rgba(255,255,255,.3);margin-top:2px">${s}</div>
  </div>`).join('')}
</div>`;

function rPB(){
  const row=el('pb_row');if(!row)return;
  const vs=[1000000,100000,10000,1000,100,10,1];
  row.innerHTML=pD.map((d,i)=>`<div class="pblock" onclick="pD[${i}]=(pD[${i}]+1)%10;rPB()" title="กดเพื่อเพิ่ม">
    <div class="pblock-box" style="transition:all .25s;${d>0?`background:${pC[i]}22;border-color:${pC[i]};color:${pC[i]}`:'background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.1);color:rgba(255,255,255,.2)'}">${d}</div>
    <div class="pblock-lbl" style="color:${d>0?pC[i]:'rgba(255,255,255,.2)'}">${pL[i]}</div>
  </div>`).join('');
  const n=pD.reduce((s,d,i)=>s+d*vs[i],0);
  const pt=el('pb_n');if(pt)pt.textContent=n.toLocaleString('th-TH');
  const parts=pD.map((d,i)=>d>0?`${d}×${vs[i].toLocaleString()}`:null).filter(Boolean);
  const pe=el('pb_e');if(pe)pe.textContent=parts.join(' + ')+(parts.length?' = '+n.toLocaleString('th-TH'):'');
  const ph=el('pb_h');
  if(ph){
    if(n>=1000000) ph.innerHTML=`🏙️ <strong>${n.toLocaleString('th-TH')}</strong> — เทียบเท่าประชากรเมืองใหญ่ อยู่ในหลักล้าน`;
    else if(n>=100000) ph.innerHTML=`🏟️ <strong>${n.toLocaleString('th-TH')}</strong> — ใกล้เคียงความจุสนามฟุตบอล อยู่ในหลักแสน`;
    else if(n>=10000) ph.innerHTML=`🏫 <strong>${n.toLocaleString('th-TH')}</strong> — ใกล้เคียงจำนวนนักเรียนในอำเภอ อยู่ในหลักหมื่น`;
    else ph.innerHTML=`💡 กดช่องสีเพื่อเพิ่มตัวเลข — หลักซ้ายมีค่ามากกว่าหลักขวา <strong>10 เท่า</strong>เสมอ`;
  }
}

/* ── Slide 2: การบวก (3 ตัวอย่าง) ── */
R.s1_2=()=>`
${SH('➕','การบวกจำนวนหลายหลัก','3 ตัวอย่าง ตั้งแต่ง่ายจนยาก — กดกล่องเพื่อดูเฉลย')}
${PC('a1','1','ไม่มีการทด ⭐','234,512 + 145,386 = ?',
  SL(1,'เตรียม','เขียน<strong>ซ้อนกัน</strong> จัดหลักให้ตรง')+
  SL(2,'บวกขวา→ซ้าย','หน่วย: 2+6=<strong>8</strong><br>สิบ: 1+8=<strong>9</strong><br>ร้อย: 5+3=<strong>8</strong><br>พัน: 4+5=<strong>9</strong><br>หมื่น: 3+4=<strong>7</strong><br>แสน: 2+1=<strong>3</strong>')+
  SL('✓','คำตอบ','','234,512 + 145,386 = <strong>379,898</strong>','hl')+
  SL('💡','ตรวจสอบ','379,898 − 145,386 = 234,512 ✓')
)}
${PC('a2','2','มีการทด ⭐⭐','456,789 + 123,456 = ?',
  SL(1,'หลักหน่วย','9+6=<strong>15</strong> → เขียน <span style="color:#4ade80">5</span> ทด <span style="color:#fbbf24">1</span> ไปหลักสิบ')+
  SL(2,'หลักสิบ','8+5+<span style="color:#fbbf24">1</span>(ทด)=<strong>14</strong> → เขียน <span style="color:#4ade80">4</span> ทด <span style="color:#fbbf24">1</span>')+
  SL(3,'หลักร้อย–แสน','7+4+1=12→ทด1 · 6+3+1=10→ทด1 · 5+2+1=<strong>8</strong> · 4+1=<strong>5</strong>')+
  SL('✓','คำตอบ','','456,789 + 123,456 = <strong>580,245</strong>','hl')
)}
${PC('a3','3','ข้ามหลักล้าน ⭐⭐⭐','ประชากรจังหวัด A มี 786,543 คน จังหวัด B มี 456,789 คน รวมกันมีประชากรกี่คน?',
  SL(1,'อ่านโจทย์','ถามหาประชากร<strong>รวม</strong> → ใช้<strong>การบวก</strong>')+
  SL(2,'บวก','786,543 + 456,789')+
  SL(3,'ทำทีละหลัก','3+9=12→2ทด1, 4+8+1=13→3ทด1, 5+7+1=13→3ทด1<br>6+6+1=13→3ทด1, 8+5+1=14→4ทด1, 7+4+1=<strong>12</strong>→2ทด1')+
  SL('✓','คำตอบ','','ประชากรรวม <strong>1,243,332 คน</strong>','hl')+
  SL('💡','สังเกต','ผลบวกข้ามไปถึงหลักล้าน! ต้องใส่ 1 ไว้ด้านหน้า')
)}`;

/* ── Slide 3: carry step-by-step (animated) ── */
const cST=[
  {r:[0,0,0,0,0,0,0],c:[0,0,0,0,0,0,0],lbl:'เริ่มต้น',h:'เตรียมพร้อม: 456,789 + 123,456 — เริ่มจาก<strong>หลักขวาสุด</strong> (หลักหน่วย) แล้วไปทางซ้าย'},
  {r:[0,0,0,0,0,0,5],c:[0,0,0,0,0,1,1],lbl:'หลักหน่วย',h:'9 + 6 = <strong>15</strong> → เขียน <span style="color:#4ade80;font-weight:700">5</span> · ทด <span style="color:#fbbf24;font-weight:700">1</span> ไปหลักสิบ'},
  {r:[0,0,0,0,0,4,5],c:[0,0,0,0,1,1,1],lbl:'หลักสิบ',h:'8 + 5 + <span style="color:#fbbf24">1</span>(ทด) = <strong>14</strong> → เขียน <span style="color:#4ade80;font-weight:700">4</span> · ทด <span style="color:#fbbf24;font-weight:700">1</span>'},
  {r:[0,0,0,0,2,4,5],c:[0,0,0,1,1,1,1],lbl:'หลักร้อย',h:'7 + 4 + <span style="color:#fbbf24">1</span>(ทด) = <strong>12</strong> → เขียน <span style="color:#4ade80;font-weight:700">2</span> · ทด <span style="color:#fbbf24;font-weight:700">1</span>'},
  {r:[0,0,0,0,2,4,5],c:[0,0,0,1,1,1,1],lbl:'หลักพัน',h:'6 + 3 + <span style="color:#fbbf24">1</span>(ทด) = <strong>10</strong> → เขียน <span style="color:#4ade80;font-weight:700">0</span> · ทด <span style="color:#fbbf24;font-weight:700">1</span>'},
  {r:[0,0,8,0,2,4,5],c:[0,0,1,1,1,1,1],lbl:'หลักหมื่น',h:'5 + 2 + <span style="color:#fbbf24">1</span>(ทด) = <strong>8</strong> → เขียน <span style="color:#4ade80;font-weight:700">8</span> ไม่ต้องทด'},
  {r:[0,5,8,0,2,4,5],c:[0,0,1,1,1,1,1],lbl:'หลักแสน',h:'4 + 1 = <strong>5</strong> → เขียน <span style="color:#4ade80;font-weight:700">5</span> — ไม่มีการทด'},
  {r:[0,5,8,0,2,4,5],c:[0,0,1,1,1,1,1],lbl:'✅ เสร็จสิ้น!',h:'456,789 + 123,456 = <span style="color:#4ade80;font-weight:700;font-size:1.25em">580,245</span> 🎉'},
];
let cs=0;
R.s1_3=()=>`
${SH('➕','การบวกแบบทด — ดูทีละขั้น','456,789 + 123,456 กดปุ่มเพื่อดูแต่ละหลัก')}
<div class="mc" style="margin-bottom:14px">
  <div class="carry-wrap" id="cw"></div>
  <div style="display:flex;align-items:center;gap:6px;justify-content:center;margin:12px 0;flex-wrap:wrap">
    <span style="font-size:12px;color:rgba(255,255,255,.35)">ตัวเลขแถวบน:</span>
    <div style="background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.3);border-radius:6px;padding:3px 10px;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:12px;color:#fbbf24">🟡 = ตัวทด</div>
    <div style="background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.3);border-radius:6px;padding:3px 10px;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:12px;color:#4ade80">🟢 = ผลลัพธ์</div>
  </div>
  <div class="carry-ctrl">
    <button class="cbtn" onclick="pC2()" id="cpb">◀ ย้อนกลับ</button>
    <button class="cbtn primary" onclick="nCa()" id="cnb">ขั้นถัดไป ▶</button>
    <button class="cbtn" onclick="cs=0;rC()">↺ เริ่มใหม่</button>
    <span class="sc-lbl" id="clab"></span>
  </div>
</div>
<div id="ch" class="info-box" style="min-height:58px;font-size:15px"></div>
<div class="g2" style="margin-top:12px">
  <div class="mc">
    <div class="mt">📝 โจทย์การลบ (ลองทำ)</div>
    <div class="mx">500,000 − 123,456 = ?<br><span style="color:rgba(255,255,255,.4)">ใช้หลักการยืม — ตรงข้ามกับการทด</span></div>
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:20px;font-weight:600;color:#4f8ef7;margin-top:8px">= 376,544</div>
  </div>
  <div class="mc">
    <div class="mt">⚡ กฎการตัดสินใจ</div>
    <div class="mx">ผลรวม <strong>&lt; 10</strong> → เขียนตัวเลขปกติ<br>ผลรวม <strong>≥ 10</strong> → เขียนหลักหน่วย + ทด 1<br><br>ผลลบ <strong>≥ 0</strong> → เขียนปกติ<br>ผลลบ <strong>&lt; 0</strong> → ยืม 10 จากหลักถัดไป</div>
  </div>
</div>`;

function rC(){
  const s=cST[cs];
  let h=`<div class="crow">${s.c.map(d=>`<div class="cbox carry">${d?'1':''}</div>`).join('')}</div>`;
  h+=`<div class="crow">${['','4','5','6','7','8','9'].map((d,i)=>`<div class="cbox num" style="${!d?'visibility:hidden':''}">${d}</div>`).join('')}</div>`;
  h+=`<div class="crow">${['+','1','2','3','4','5','6'].map((d,i)=>`<div class="cbox ${i===0?'op':'num'}">${d}</div>`).join('')}</div>`;
  h+=`<div class="crow">${Array(7).fill(0).map(()=>`<div class="cbox ln"></div>`).join('')}</div>`;
  h+=`<div class="crow">${s.r.map(d=>`<div class="cbox res">${d}</div>`).join('')}</div>`;
  const cw=el('cw');if(cw)cw.innerHTML=h;
  const ch=el('ch');if(ch)ch.innerHTML=`<span style="color:#4f8ef7;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-weight:600">${s.lbl}:</span> ${s.h}`;
  const cl=el('clab');if(cl)cl.textContent=`ขั้นที่ ${cs+1}/${cST.length}`;
  const cp=el('cpb');if(cp)cp.disabled=cs===0;
  const cn=el('cnb');if(cn)cn.disabled=cs===cST.length-1;
}
function nCa(){if(cs<cST.length-1){cs++;rC();}}
function pC2(){if(cs>0){cs--;rC();}}

/* ── Slide 4: การคูณยาว (ละเอียด) ── */
R.s1_4=()=>`
${SH('✖️','การคูณยาว — ทีละหลัก','เรียนรู้วิธีคูณแบบละเอียด พร้อมภาพแสดงขั้นตอน')}

<div class="mc" style="margin-bottom:14px">
  <div class="mt">📐 หลักการคูณยาว</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
    <div style="background:rgba(79,142,247,.08);border-radius:10px;padding:12px;border-left:3px solid #4f8ef7">
      <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#4f8ef7;margin-bottom:6px">กฎสำคัญ</div>
      <div style="font-size:14px;color:rgba(255,255,255,.75);line-height:1.8">
        1. คูณ<strong>ขวาไปซ้าย</strong> ทีละหลัก<br>
        2. ผล ≥ 10 → เขียนหลักหน่วย <span style="color:#4ade80">■</span> ทด <span style="color:#fbbf24">■</span><br>
        3. หลักถัดไป ต้องบวกตัวทดด้วย<br>
        4. ตรวจสอบด้วยการหาร
      </div>
    </div>
    <div style="background:rgba(79,142,247,.05);border-radius:10px;padding:12px">
      <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#4f8ef7;margin-bottom:6px">ตัวอย่างผลคูณ 1 หลัก</div>
      <div style="font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:13px;color:rgba(255,255,255,.6);line-height:2">
        6×7=42 → เขียน<span style="color:#4ade80">2</span> ทด<span style="color:#fbbf24">4</span><br>
        7×7=49 → เขียน<span style="color:#4ade80">9</span> ทด<span style="color:#fbbf24">4</span><br>
        8×7=56 → เขียน<span style="color:#4ade80">6</span> ทด<span style="color:#fbbf24">5</span><br>
        9×7=63 → เขียน<span style="color:#4ade80">3</span> ทด<span style="color:#fbbf24">6</span>
      </div>
    </div>
  </div>
</div>

${PC('m1','1','คูณ 1 หลัก — ทีละขั้น ⭐','123,456 × 7 = ?',`
<div style="overflow-x:auto;margin-bottom:14px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
  <tr>
    <td style="padding:4px 6px;font-size:13px;color:rgba(255,255,255,.4);text-align:right">ทด:</td>
    ${['','','4','3','2','1',''].map(v=>`<td style="width:42px;height:32px;text-align:center;font-size:14px;font-weight:700;color:#fbbf24;background:rgba(251,191,36,.08);border-radius:5px">${v}</td>`).join('')}
  </tr>
  <tr>
    <td style="padding:4px 6px;font-size:13px;color:rgba(255,255,255,.4);text-align:right">×7:</td>
    ${['1','2','3','4','5','6'].map((v,i)=>`<td style="width:42px;height:44px;text-align:center;font-size:22px;font-weight:600;color:${i===5?'#4f8ef7':'rgba(255,255,255,.85)'}">${v}</td>`).join('')}
    <td style="width:42px;height:44px;text-align:center;font-size:22px;font-weight:700;color:#ef4444">7</td>
  </tr>
  <tr>
    <td colspan="2" style="border-top:2px solid rgba(255,255,255,.25);padding:2px"></td>
    <td colspan="6" style="border-top:2px solid rgba(255,255,255,.25)"></td>
  </tr>
  <tr>
    <td style="padding:4px 6px;font-size:13px;color:rgba(255,255,255,.4);text-align:right">ผล:</td>
    ${['8','6','4','1','9','2'].map(v=>`<td style="width:42px;height:44px;text-align:center;font-size:22px;font-weight:700;color:#4ade80">${v}</td>`).join('')}
    <td></td>
  </tr>
</table>
</div>
${SL(1,'หลักหน่วย','6 × 7 = 42 → เขียน <span style="color:#4ade80;font-weight:700">2</span> · ทด <span style="color:#fbbf24;font-weight:700">4</span> ไว้บนหลักสิบ')}
${SL(2,'หลักสิบ','5 × 7 = 35 + <span style="color:#fbbf24">4</span>(ทด) = <strong>39</strong> → เขียน <span style="color:#4ade80;font-weight:700">9</span> · ทด <span style="color:#fbbf24;font-weight:700">3</span>')}
${SL(3,'หลักร้อย','4 × 7 = 28 + <span style="color:#fbbf24">3</span>(ทด) = <strong>31</strong> → เขียน <span style="color:#4ade80;font-weight:700">1</span> · ทด <span style="color:#fbbf24;font-weight:700">3</span>')}
${SL(4,'หลักพัน','3 × 7 = 21 + <span style="color:#fbbf24">3</span>(ทด) = <strong>24</strong> → เขียน <span style="color:#4ade80;font-weight:700">4</span> · ทด <span style="color:#fbbf24;font-weight:700">2</span>')}
${SL(5,'หลักหมื่น','2 × 7 = 14 + <span style="color:#fbbf24">2</span>(ทด) = <strong>16</strong> → เขียน <span style="color:#4ade80;font-weight:700">6</span> · ทด <span style="color:#fbbf24;font-weight:700">1</span>')}
${SL(6,'หลักแสน','1 × 7 = 7 + <span style="color:#fbbf24">1</span>(ทด) = <strong>8</strong> → เขียน <span style="color:#4ade80;font-weight:700">8</span>')}
${SL('✓','คำตอบ','','123,456 × 7 = <strong>864,192</strong>','hl')}
${SL('💡','ตรวจสอบ','864,192 ÷ 7 = 123,456 ✓')}
`)}

${PC('m2','2','คูณ 2 หลัก — แยกบรรทัด ⭐⭐','456 × 32 = ?',`
<div style="overflow-x:auto;margin-bottom:14px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
  <tr>
    <td style="padding:4px 10px;font-size:13px;color:rgba(255,255,255,.4)">ตั้งคูณ:</td>
    <td colspan="4" style="text-align:right;padding:4px">
      <span style="font-size:22px;font-weight:600;color:rgba(255,255,255,.85)">4 5 6</span>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 10px;font-size:13px;color:rgba(255,255,255,.4)"></td>
    <td colspan="4" style="text-align:right;padding:4px;border-bottom:1px solid rgba(255,255,255,.2)">
      <span style="font-size:22px;font-weight:600;color:#ef4444">× 3 2</span>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 10px;font-size:12px;color:#4f8ef7">456×2:</td>
    <td colspan="4" style="text-align:right;padding:4px">
      <span style="font-size:20px;font-weight:600;color:#4ade80">9 1 2</span>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 10px;font-size:12px;color:#a855f7">456×30:</td>
    <td colspan="4" style="text-align:right;padding:4px;border-bottom:1px solid rgba(255,255,255,.2)">
      <span style="font-size:20px;font-weight:600;color:#c084fc">1 3 6 8 0</span>
    </td>
  </tr>
  <tr>
    <td style="padding:4px 10px;font-size:13px;color:rgba(255,255,255,.4)">รวม:</td>
    <td colspan="4" style="text-align:right;padding:4px">
      <span style="font-size:22px;font-weight:700;color:#fbbf24">1 4 5 9 2</span>
    </td>
  </tr>
</table>
</div>
${SL(1,'คูณด้วยหลักหน่วย (2)','456 × 2 = <strong style="color:#4ade80">912</strong><br><small>6×2=12→เขียน2ทด1 · 5×2=10+1=11→เขียน1ทด1 · 4×2=8+1=9</small>')}
${SL(2,'คูณด้วยหลักสิบ (3)','456 × 3 = 1,368<br>แล้วขยับซ้าย 1 ตำแหน่ง (เติม 0) → <strong style="color:#c084fc">13,680</strong>')}
${SL(3,'บวกผลลัพธ์','912 + 13,680 = <strong>14,592</strong>')}
${SL('✓','คำตอบ','','456 × 32 = <strong>14,592</strong>','hl')}
${SL('💡','ทำไมต้องเลื่อน?','เพราะ 32 = 30 + 2 และ 456×30 = 456×3×10 ต้องเลื่อน 1 หลัก')}
`)}

${PC('m3','3','คูณ 3 หลัก × 2 หลัก ⭐⭐⭐','234 × 156 = ?',`
<div style="overflow-x:auto;margin-bottom:14px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:18px">
  <tr><td style="padding:3px 8px;color:rgba(255,255,255,.4);font-size:12px">ตั้งคูณ</td>
      <td style="padding:3px 6px;text-align:right" colspan="5"><span style="color:rgba(255,255,255,.85)">2 3 4</span></td></tr>
  <tr><td></td>
      <td style="padding:3px 6px;text-align:right;border-bottom:2px solid rgba(255,255,255,.2)" colspan="5">
        <span style="color:#ef4444">× 1 5 6</span></td></tr>
  <tr><td style="padding:3px 8px;color:#4f8ef7;font-size:11px">×6→</td>
      <td colspan="5" style="text-align:right;padding:3px 6px"><span style="color:#4ade80">1 4 0 4</span></td></tr>
  <tr><td style="padding:3px 8px;color:#a855f7;font-size:11px">×50→</td>
      <td colspan="5" style="text-align:right;padding:3px 6px"><span style="color:#c084fc">1 1 7 0 0</span></td></tr>
  <tr><td style="padding:3px 8px;color:#f59e0b;font-size:11px">×100→</td>
      <td colspan="5" style="text-align:right;padding:3px 6px;border-bottom:2px solid rgba(255,255,255,.2)">
        <span style="color:#fcd34d">2 3 4 0 0</span></td></tr>
  <tr><td style="padding:3px 8px;color:rgba(255,255,255,.4);font-size:12px">รวม</td>
      <td colspan="5" style="text-align:right;padding:3px 6px"><span style="color:#fbbf24;font-weight:700">3 6 5 0 4</span></td></tr>
</table>
</div>
${SL(1,'ขั้นที่ 1: × 6','234 × 6 = <span style="color:#4ade80">1,404</span><br>4×6=24→4ทด2 · 3×6=18+2=20→0ทด2 · 2×6=12+2=14→เขียน14')}
${SL(2,'ขั้นที่ 2: × 50','234 × 5 = 1,170 แล้วเลื่อนซ้าย 1 ตำแหน่ง = <span style="color:#c084fc">11,700</span>')}
${SL(3,'ขั้นที่ 3: × 100','234 × 1 = 234 แล้วเลื่อนซ้าย 2 ตำแหน่ง = <span style="color:#fcd34d">23,400</span>')}
${SL(4,'รวมทั้งหมด','1,404 + 11,700 + 23,400 = <strong>36,504</strong>')}
${SL('✓','คำตอบ','','234 × 156 = <strong>36,504</strong>','hl')}
${SL('💡','หลักการ','ตัวคูณ n หลัก → ได้ผลบรรทัด n บรรทัด แต่ละบรรทัดเลื่อนซ้าย 1 ตำแหน่งเพิ่ม')}
`)}

${PC('m4','4','โจทย์ราคาสินค้า ⭐⭐','ร้านค้าขายเสื้อผ้า ราคา 349 บาท/ตัว ขายได้ 156 ตัว รายได้รวมเท่าไร?',`
${SL(1,'วิเคราะห์','ราคาต่อตัว × จำนวนตัว → ใช้การคูณ: 349 × 156')}
${SL(2,'แยกคูณ','349 × 6 = <strong>2,094</strong><br>349 × 50 = <strong>17,450</strong><br>349 × 100 = <strong>34,900</strong>')}
${SL(3,'รวม','2,094 + 17,450 = 19,544<br>19,544 + 34,900 = <strong>54,444</strong>')}
${SL('✓','คำตอบ','','รายได้รวม <strong>54,444 บาท</strong>','hl')}
${SL('💡','ตรวจ','54,444 ÷ 156 = 349 ✓')}
`)}

<div class="mc" style="margin-top:12px">
  <div class="mt">🧮 เครื่องคำนวณการคูณ</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:10px">
    <input type="number" id="m1a" value="234" style="width:100px;font-size:18px" oninput="upM1()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">×</span>
    <input type="number" id="m1b" value="156" min="1" max="9999" style="width:90px;font-size:18px" oninput="upM1()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">=</span>
    <span id="m1r" style="font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:32px;font-weight:600;color:#4f8ef7"></span>
  </div>
  <div id="m1steps" style="margin-top:10px;font-size:13px;color:rgba(255,255,255,.45);text-align:center"></div>
</div>`;

function upM1(){
  const a=parseInt(el('m1a')?.value)||0,b=parseInt(el('m1b')?.value)||1;
  const r=el('m1r');if(r)r.textContent=fmt(a*b);
  const s=el('m1steps');
  if(s){
    const bStr=String(b);
    const parts=bStr.split('').reverse().map((d,i)=>{
      const mult=parseInt(d)*Math.pow(10,i);
      const val=a*parseInt(d);
      const shifted=val*Math.pow(10,i);
      return `${a}×${d}×${Math.round(Math.pow(10,i))}=${fmt(shifted)}`;
    }).reverse();
    s.innerHTML=parts.join(' + ')+' = <strong style="color:#4f8ef7">'+fmt(a*b)+'</strong>';
  }
}

/* ── Slide 5: การหารยาว (ละเอียด) ── */
R.s1_5=()=>`
${SH('➗','การหารยาว — ทีละขั้น','เรียนรู้วิธีหารแบบละเอียด พร้อมภาพแสดงขั้นตอน')}

<div class="mc" style="margin-bottom:14px">
  <div class="mt">📐 หลักการหารยาว (Long Division)</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
    <div style="background:rgba(79,142,247,.08);border-radius:10px;padding:12px;border-left:3px solid #4f8ef7">
      <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#4f8ef7;margin-bottom:6px">4 ขั้นตอนวนซ้ำ</div>
      <div style="font-size:14px;color:rgba(255,255,255,.75);line-height:2">
        <span style="color:#4f8ef7;font-weight:700">①</span> <strong>หาร</strong> — หารตัวเลขปัจจุบัน<br>
        <span style="color:#22c55e;font-weight:700">②</span> <strong>คูณ</strong> — ผลหาร × ตัวหาร<br>
        <span style="color:#f59e0b;font-weight:700">③</span> <strong>ลบ</strong> — ลบผลออก<br>
        <span style="color:#a855f7;font-weight:700">④</span> <strong>ดึงลง</strong> — ดึงตัวเลขถัดไปลงมา
      </div>
    </div>
    <div style="background:rgba(79,142,247,.05);border-radius:10px;padding:12px">
      <div style="font-size:12px;font-weight:700;letter-spacing:1px;color:#4f8ef7;margin-bottom:6px">สูตรตรวจสอบ</div>
      <div style="font-size:15px;color:rgba(255,255,255,.7);line-height:1.8;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
        ตัวตั้ง = ผลหาร × ตัวหาร + เศษ<br><br>
        <span style="color:#4ade80">ตัวอย่าง:</span><br>
        17 ÷ 5 = 3 เศษ 2<br>
        ตรวจ: 3×5+2 = <strong>17</strong> ✓
      </div>
    </div>
  </div>
</div>

${PC('d1','1','หารด้วย 1 หลัก — ทีละขั้น ⭐','8,765 ÷ 4 = ?',`
<div style="overflow-x:auto;margin-bottom:16px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
  <thead>
    <tr>
      <th style="padding:4px 8px;font-size:11px;color:rgba(255,255,255,.35);font-weight:400;text-align:center">ขั้น</th>
      <th style="padding:4px 8px;font-size:11px;color:#4f8ef7;font-weight:600;text-align:center">① หาร</th>
      <th style="padding:4px 8px;font-size:11px;color:#22c55e;font-weight:600;text-align:center">② คูณ</th>
      <th style="padding:4px 8px;font-size:11px;color:#f59e0b;font-weight:600;text-align:center">③ ลบ</th>
      <th style="padding:4px 8px;font-size:11px;color:#a855f7;font-weight:600;text-align:center">④ ดึงลง</th>
      <th style="padding:4px 8px;font-size:11px;color:rgba(255,255,255,.35);font-weight:400;text-align:center">ผลหาร</th>
    </tr>
  </thead>
  <tbody>
    ${[
      ['1','8 ÷ 4','= 2','8 − 8 = 0','ดึง 7 → 07','2'],
      ['2','7 ÷ 4','= 1 เศษ 3','7 − 4 = 3','ดึง 6 → 36','21'],
      ['3','36 ÷ 4','= 9','36 − 36 = 0','ดึง 5 → 05','219'],
      ['4','5 ÷ 4','= 1 เศษ 1','5 − 4 = 1','ไม่มีตัวถัดไป','<span style="color:#fbbf24">2,191 เศษ 1</span>'],
    ].map(([step,div,q,sub,pull,res])=>`
    <tr style="border-top:1px solid rgba(255,255,255,.06)">
      <td style="padding:8px;text-align:center;color:rgba(255,255,255,.4);font-size:13px">${step}</td>
      <td style="padding:8px;text-align:center;color:#4f8ef7;font-size:14px">${div}<br><span style="font-size:12px;color:rgba(255,255,255,.5)">${q}</span></td>
      <td style="padding:8px;text-align:center;color:#22c55e;font-size:13px">${sub.split('=')[0]}<br>= ${sub.split('=')[1]}</td>
      <td style="padding:8px;text-align:center;color:#f59e0b;font-size:13px">${sub.replace('−','')}</td>
      <td style="padding:8px;text-align:center;color:#a855f7;font-size:13px">${pull}</td>
      <td style="padding:8px;text-align:center;font-weight:700;color:rgba(255,255,255,.85);font-size:14px">${res}</td>
    </tr>`).join('')}
  </tbody>
</table>
</div>
${SL('✓','คำตอบ','','8,765 ÷ 4 = <strong>2,191</strong> เศษ <span style="color:#fbbf24">1</span>','hl')}
${SL('💡','ตรวจสอบ','2,191 × 4 + 1 = 8,764 + 1 = 8,765 ✓')}
`)}

${PC('d2','2','หารด้วย 1 หลัก มีเศษหลายขั้น ⭐⭐','456,789 ÷ 7 = ?',`
<div style="overflow-x:auto;margin-bottom:16px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
  <thead>
    <tr>
      <th style="padding:4px 8px;font-size:11px;color:rgba(255,255,255,.35);font-weight:400">ขั้น</th>
      <th style="padding:4px 8px;font-size:11px;color:#4f8ef7;font-weight:600">ตัวหาร</th>
      <th style="padding:4px 8px;font-size:11px;color:#22c55e;font-weight:600">ผลหาร</th>
      <th style="padding:4px 8px;font-size:11px;color:#f59e0b;font-weight:600">7×ผล</th>
      <th style="padding:4px 8px;font-size:11px;color:#a855f7;font-weight:600">เศษ+ดึง</th>
    </tr>
  </thead>
  <tbody>
    ${[
      ['1','4','0 (4&lt;7)','—','ดึง 5 → <strong>45</strong>'],
      ['2','45','<span style="color:#4ade80">6</span>','7×6=42','45−42=3 ดึง 6 → <strong>36</strong>'],
      ['3','36','<span style="color:#4ade80">5</span>','7×5=35','36−35=1 ดึง 7 → <strong>17</strong>'],
      ['4','17','<span style="color:#4ade80">2</span>','7×2=14','17−14=3 ดึง 8 → <strong>38</strong>'],
      ['5','38','<span style="color:#4ade80">5</span>','7×5=35','38−35=3 ดึง 9 → <strong>39</strong>'],
      ['6','39','<span style="color:#4ade80">5</span>','7×5=35','39−35=<span style="color:#fbbf24"><strong>4</strong></span> (เศษสุดท้าย)'],
    ].map(([step,div,q,mult,rem])=>`
    <tr style="border-top:1px solid rgba(255,255,255,.06)">
      <td style="padding:7px 8px;text-align:center;color:rgba(255,255,255,.4);font-size:13px">${step}</td>
      <td style="padding:7px 8px;text-align:center;color:#4f8ef7;font-size:15px;font-weight:600">${div}</td>
      <td style="padding:7px 8px;text-align:center;font-size:16px;font-weight:700">${q}</td>
      <td style="padding:7px 8px;text-align:center;color:#f59e0b;font-size:13px">${mult}</td>
      <td style="padding:7px 8px;text-align:center;color:#a855f7;font-size:13px">${rem}</td>
    </tr>`).join('')}
  </tbody>
</table>
</div>
<div style="text-align:center;margin:10px 0;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:16px;color:rgba(255,255,255,.7)">
  ผลหาร (อ่านจากบนลงล่าง): <strong style="color:#4ade80;font-size:20px">0 6 5 2 5 5</strong> = <strong style="color:#4f8ef7">65,255</strong>
</div>
${SL('✓','คำตอบ','','456,789 ÷ 7 = <strong>65,255</strong> เศษ <span style="color:#fbbf24">4</span>','hl')}
${SL('💡','ตรวจสอบ','65,255 × 7 + 4 = 456,785 + 4 = 456,789 ✓')}
`)}

${PC('d3','3','หารด้วย 2 หลัก ⭐⭐⭐','3,876 ÷ 12 = ?',`
<div style="overflow-x:auto;margin-bottom:16px">
<table style="border-collapse:collapse;margin:0 auto;font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif">
  <thead>
    <tr>
      <th style="padding:4px 8px;font-size:11px;color:rgba(255,255,255,.35);font-weight:400">ขั้น</th>
      <th style="padding:4px 8px;font-size:11px;color:#4f8ef7;font-weight:600">ตัวหาร</th>
      <th style="padding:4px 8px;font-size:11px;color:#22c55e;font-weight:600">คาดเดา ÷12</th>
      <th style="padding:4px 8px;font-size:11px;color:#f59e0b;font-weight:600">12×ผล</th>
      <th style="padding:4px 8px;font-size:11px;color:#a855f7;font-weight:600">เศษ+ดึง</th>
    </tr>
  </thead>
  <tbody>
    ${[
      ['1','38','38÷12 ≈ <span style="color:#4ade80"><strong>3</strong></span>','12×3=36','38−36=2 ดึง 7 → <strong>27</strong>'],
      ['2','27','27÷12 ≈ <span style="color:#4ade80"><strong>2</strong></span>','12×2=24','27−24=3 ดึง 6 → <strong>36</strong>'],
      ['3','36','36÷12 = <span style="color:#4ade80"><strong>3</strong></span>','12×3=36','36−36=<span style="color:#fbbf24"><strong>0</strong></span> (ลงตัว!)'],
    ].map(([step,div,q,mult,rem])=>`
    <tr style="border-top:1px solid rgba(255,255,255,.06)">
      <td style="padding:7px 8px;text-align:center;color:rgba(255,255,255,.4)">${step}</td>
      <td style="padding:7px 8px;text-align:center;color:#4f8ef7;font-size:15px;font-weight:600">${div}</td>
      <td style="padding:7px 8px;text-align:center;font-size:14px">${q}</td>
      <td style="padding:7px 8px;text-align:center;color:#f59e0b;font-size:13px">${mult}</td>
      <td style="padding:7px 8px;text-align:center;color:#a855f7;font-size:13px">${rem}</td>
    </tr>`).join('')}
  </tbody>
</table>
</div>
${SL('✓','คำตอบ','','3,876 ÷ 12 = <strong>323</strong> (ลงตัว!)','hl')}
${SL('💡','เทคนิคคาดเดา','เมื่อหารด้วย 12: ดูตัวเลขหลักแรกหาร 1 ก่อน แล้วปรับ<br>เช่น 38÷12: 3×12=36 (น้อยกว่า 38) · 4×12=48 (มากกว่า 38) → เลือก <strong>3</strong>')}
${SL('💡','ตรวจสอบ','323 × 12 = 3,876 ✓')}
`)}

${PC('d4','4','โจทย์ชีวิตจริง ⭐⭐','แจกเงินค่าจ้าง 2,500,000 บาท ให้พนักงาน 48 คน เท่าๆ กัน คนละเท่าไร?',`
${SL(1,'วิเคราะห์','แบ่งเงินเท่ากัน → ใช้การหาร: 2,500,000 ÷ 48')}
${SL(2,'ขั้นที่ 1: 25÷48','25 < 48 → ดึง 0 ลงมา → 250')}
${SL(3,'ขั้นที่ 2: 250÷48','250÷48 ≈ 5 (48×5=240) → เศษ 10 ดึง 0 → 100')}
${SL(4,'ขั้นที่ 3: 100÷48','100÷48 ≈ 2 (48×2=96) → เศษ 4 ดึง 0 → 40')}
${SL(5,'ขั้นที่ 4: 40÷48','40 < 48 → ผลหาร 0 ดึง 0 → 400')}
${SL(6,'ขั้นที่ 5: 400÷48','400÷48 ≈ 8 (48×8=384) → เศษ 16')}
${SL('✓','คำตอบ','','คนละ <strong>52,083 บาท</strong> เหลือ <strong>16 บาท</strong>','hl')}
${SL('💡','ตรวจ','52,083 × 48 + 16 = 2,499,984 + 16 = 2,500,000 ✓')}
`)}

<div class="mc" style="margin-top:12px">
  <div class="mt">🧮 เครื่องคำนวณการหาร</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:10px">
    <input type="number" id="d1a" value="456789" style="width:120px;font-size:18px" oninput="upD1()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">÷</span>
    <input type="number" id="d1b" value="7" min="1" max="9999" style="width:80px;font-size:18px" oninput="upD1()">
    <div id="d1r" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center"></div>
  </div>
  <div id="d1verify" style="margin-top:8px;font-size:13px;color:rgba(255,255,255,.4);text-align:center"></div>
</div>`;

function upD1(){
  const a=parseInt(el('d1a')?.value)||0,b=parseInt(el('d1b')?.value)||1;
  const q=Math.floor(a/b),r2=a%b;
  const dr=el('d1r');
  if(dr)dr.innerHTML=`
    <div style="text-align:center">
      <div style="font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:28px;font-weight:600;color:#4f8ef7">${fmt(q)}</div>
      <div style="font-size:11px;color:rgba(255,255,255,.35)">ผลหาร</div>
    </div>
    ${r2>0?`<div style="text-align:center">
      <div style="font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:28px;font-weight:600;color:#fbbf24">เศษ ${r2}</div>
      <div style="font-size:11px;color:rgba(255,255,255,.35)">เศษ</div>
    </div>`:`<div style="font-family:'Mitr','Noto Sans Thai',Tahoma,sans-serif;font-size:16px;color:#22c55e">ลงตัว ✓</div>`}`;
  const dv=el('d1verify');
  if(dv)dv.innerHTML=`ตรวจสอบ: ${fmt(q)} × ${b} + ${r2} = <strong style="color:#4ade80">${fmt(a)}</strong> ✓`;
}

/* ── Slide 6: โจทย์ชีวิตจริง 5 สถานการณ์ ── */
R.s1_6=()=>`
${SH('📖','โจทย์สถานการณ์จริง','6 เรื่องราวจากชีวิตจริง — กดกล่องเพื่อดูเฉลยทีละขั้น')}

${PC('w1','1','🏠 ซื้อบ้าน','พ่อแม่มีเงินออม 3,500,000 บาท ซื้อบ้านราคา 2,890,000 บาท และค่าตกแต่งอีก 345,000 บาท เหลือเงินกี่บาท?',
  SL(1,'อ่านโจทย์','เงินที่ต้องจ่าย = ค่าบ้าน + ค่าตกแต่ง แล้วนำมาลบออกจากเงินออม')+
  SL(2,'รวมค่าใช้จ่าย','2,890,000 + 345,000 = <strong>3,235,000 บาท</strong>')+
  SL(3,'ลบจากเงินออม','3,500,000 − 3,235,000 = <strong>265,000 บาท</strong>')+
  SL('✓','คำตอบ','','เหลือเงิน <strong>265,000 บาท</strong>','hl')+
  SL('💡','เทียบให้เห็นภาพ','ค่าบ้าน 2,890,000 บาท ≈ เงินเดือน 24,000 บาท × 120 เดือน (10 ปี!)')
)}

${PC('w2','2','🛒 ห้างสรรพสินค้า','ห้างในกรุงเทพฯ มีลูกค้า 45,600 คน/วัน ห้างในต่างจังหวัด 28,400 คน/วัน ใน 1 เดือน (30 วัน) มีลูกค้ารวมกันกี่คน?',
  SL(1,'หาลูกค้ารวมต่อวัน','45,600 + 28,400 = <strong>74,000 คน/วัน</strong>')+
  SL(2,'คูณ 30 วัน','74,000 × 30 = 74,000 × 3 × 10<br>= 222,000 × 10 = <strong>2,220,000 คน/เดือน</strong>')+
  SL('✓','คำตอบ','','มีลูกค้ารวม <strong>2,220,000 คน</strong> ใน 1 เดือน','hl')+
  SL('💡','น่าสนใจ','เท่ากับประชากรจังหวัดเชียงใหม่เกือบ 3 จังหวัด!')
)}

${PC('w3','3','🚗 ราคารถยนต์','รถยนต์ไฟฟ้ารุ่นใหม่ราคา 1,290,000 บาท ดาวน์ 30% และผ่อนรายเดือน 60 งวด ถามว่า<br>(ก) เงินดาวน์เท่าไร? (ข) ยอดผ่อนต่อเดือน (ไม่คิดดอกเบี้ย)?',
  SL(1,'(ก) เงินดาวน์','1,290,000 × 30 ÷ 100 = <strong>387,000 บาท</strong>')+
  SL(2,'ยอดที่เหลือผ่อน','1,290,000 − 387,000 = <strong>903,000 บาท</strong>')+
  SL(3,'(ข) ต่อเดือน','903,000 ÷ 60 = <strong>15,050 บาท/เดือน</strong>')+
  SL('✓','คำตอบ','','ดาวน์ <strong>387,000 บาท</strong> · ผ่อนเดือนละ <strong>15,050 บาท</strong>','hl')
)}

${PC('w4','4','🏙️ ประชากรจังหวัด','จังหวัดใหญ่ 3 จังหวัดมีประชากร:<br>กรุงเทพฯ 10,539,415 คน · นนทบุรี 1,354,167 คน · สมุทรปราการ 1,326,397 คน<br>รวมกันมีประชากรกี่คน? ต่างจากประชากรทั้งประเทศ (66,000,000 คน) เท่าไร?',
  SL(1,'รวม 3 จังหวัด','10,539,415 + 1,354,167 = 11,893,582<br>11,893,582 + 1,326,397 = <strong>13,219,979 คน</strong>')+
  SL(2,'ต่างจากทั้งประเทศ','66,000,000 − 13,219,979 = <strong>52,780,021 คน</strong>')+
  SL('✓','คำตอบ','','รวม 3 จังหวัด <strong>13,219,979 คน</strong> · ที่เหลืออีก <strong>52,780,021 คน</strong>','hl')+
  SL('💡','น่าคิด','3 จังหวัดนี้มีประชากร ≈ 20% ของประเทศ!')
)}

${PC('w5','5','✈️ สายการบิน','สายการบินหนึ่งบินเส้นทางกรุงเทพ–ภูเก็ต ระยะทาง 840 กม. วันละ 24 เที่ยวบิน แต่ละเที่ยวบินมีผู้โดยสาร 180 คน ใน 1 ปี (365 วัน) มีผู้โดยสารรวมกี่คน?',
  SL(1,'ผู้โดยสารต่อวัน','24 × 180 = <strong>4,320 คน/วัน</strong>')+
  SL(2,'คูณ 365 วัน','4,320 × 365<br>= 4,320 × 300 + 4,320 × 65<br>= 1,296,000 + 280,800 = <strong>1,576,800 คน/ปี</strong>')+
  SL('✓','คำตอบ','','มีผู้โดยสารรวม <strong>1,576,800 คน</strong> ต่อปี','hl')+
  SL('💡','เทียบ','เท่ากับพาคนจังหวัดนครราชสีมาทั้งจังหวัดบินไปกลับ 1 รอบ!')
)}

${PC('w6','6','🏫 งบประมาณโรงเรียน ⭐⭐⭐','โรงเรียนได้รับงบประมาณ 8,500,000 บาท แบ่งเป็น:<br>• ค่าสื่อการสอน 1,250,000 บาท<br>• ซ่อมแซมอาคาร 2,375,000 บาท<br>• กิจกรรมนักเรียน 875,000 บาท<br>เหลืองบสำหรับเงินเดือนครูกี่บาท? ถ้ามีครู 48 คน เฉลี่ยคนละเท่าไร?',
  SL(1,'รวมค่าใช้จ่าย 3 รายการ','1,250,000 + 2,375,000 = 3,625,000<br>3,625,000 + 875,000 = <strong>4,500,000 บาท</strong>')+
  SL(2,'งบเหลือสำหรับเงินเดือน','8,500,000 − 4,500,000 = <strong>4,000,000 บาท</strong>')+
  SL(3,'เฉลี่ยต่อคน','4,000,000 ÷ 48 = <strong>83,333 บาท</strong> เศษ 16 บาท')+
  SL('✓','คำตอบ','','งบเงินเดือน <strong>4,000,000 บาท</strong> · เฉลี่ยครูคนละ <strong>83,333 บาท</strong>','hl')+
  SL('💡','ตรวจ','83,333 × 48 + 16 = 3,999,984 + 16 = 4,000,000 ✓')
)}`;

/* ── Quiz ── */
const q1b=[
  {q:'บ้านราคา 2,890,000 บาท ดาวน์ 500,000 บาท เหลือผ่อนกี่บาท?',opts:['2,390,000','2,490,000','2,290,000','2,400,000'],ans:0,exp:'2,890,000−500,000=2,390,000 บาท'},
  {q:'ประชากรกรุงเทพฯ 10,539,415 คน ย้ายออก 234,567 คน เหลือกี่คน?',opts:['10,304,848','10,314,848','10,304,748','10,314,748'],ans:0,exp:'10,539,415−234,567=10,304,848 คน'},
  {q:'ห้างมีลูกค้า 45,600 คน/วัน ใน 30 วัน มีกี่คน?',opts:['1,368,000','1,268,000','1,468,000','1,308,000'],ans:0,exp:'45,600×30=1,368,000 คน'},
  {q:'รถไฟฟ้าราคา 1,290,000 บาท ดาวน์ 387,000 บาท เหลือผ่อนกี่บาท?',opts:['903,000','913,000','893,000','923,000'],ans:0,exp:'1,290,000−387,000=903,000 บาท'},
  {q:'โรงเรียนได้งบ 8,500,000 บาท ใช้ไป 4,500,000 บาท เหลือกี่บาท?',opts:['4,000,000','3,000,000','5,000,000','3,500,000'],ans:0,exp:'8,500,000−4,500,000=4,000,000 บาท'},
  {q:'สายการบินมีผู้โดยสาร 4,320 คน/วัน ใน 365 วัน มีกี่คน?',opts:['1,576,800','1,476,800','1,676,800','1,526,800'],ans:0,exp:'4,320×365=1,576,800 คน'},
  {q:'นนทบุรี 1,354,167 คน + สมุทรปราการ 1,326,397 คน รวม?',opts:['2,680,564','2,690,564','2,670,564','2,580,564'],ans:0,exp:'1,354,167+1,326,397=2,680,564 คน'},
  {q:'งบ 4,000,000 บาท แบ่งให้ครู 48 คน คนละประมาณกี่บาท?',opts:['83,333','80,000','85,000','75,000'],ans:0,exp:'4,000,000÷48≈83,333 บาท'},
  {q:'777,777 ÷ 7 = ?',opts:['110,111','111,111','111,001','110,011'],ans:1,exp:'777,777÷7=111,111'},
  {q:'รถวิ่ง 24 เที่ยว/วัน วันละ 840 กม./เที่ยว ใน 30 วันวิ่งรวมกี่กม.?',opts:['604,800','640,800','604,080','640,080'],ans:0,exp:'24×840×30=604,800 กม.'},
];
R.s1_q=()=>{setTimeout(()=>initQ(q1b),40);return mkQ();};

/* ══════════════════════════════
   T2 — เศษส่วน
══════════════════════════════ */
R.s2_0=()=>`
${SH('➗','เศษส่วน','เปรียบเทียบ · เรียงลำดับ · โจทย์ประยุกต์')}
<div class="g2" style="margin-bottom:16px">
  ${IC('📋 ประเภทเศษส่วน','• <strong>เศษส่วนแท้</strong>: ตัวเศษ &lt; ตัวส่วน → 3/4<br>• <strong>เศษเกิน</strong>: ตัวเศษ ≥ ตัวส่วน → 7/4<br>• <strong>จำนวนคละ</strong>: 1¾ = 7/4<br>• <strong>อย่างต่ำ</strong>: ห.ร.ม.(a,b)=1')}
  ${IC('🔑 วิธีเปรียบเทียบ','1. ตัวส่วน<strong>เท่ากัน</strong> → เปรียบตัวเศษ<br>2. ตัวส่วน<strong>ต่างกัน</strong> → หา ค.ร.น. ก่อน<br>3. ตัวเศษ<strong>เท่ากัน</strong> → ตัวส่วนมาก ค่าน้อย<br>4. แปลงเป็น<strong>ทศนิยม</strong> เปรียบ')}
</div>
<div class="mc">
  <div class="mt">ภาพเปรียบเทียบ</div>
  <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:10px">
    ${[['1/2','#22c55e',50],['3/4','#4f8ef7',75],['2/3','#a855f7',67],['1/4','#f59e0b',25],['5/6','#ef4444',83]].map(([l,c,p])=>`
    <div style="text-align:center">
      <div style="width:70px;height:70px;border-radius:50%;background:conic-gradient(${c} 0% ${p}%,rgba(255,255,255,.07) ${p}% 100%);margin:0 auto 6px;border:2px solid ${c}"></div>
      <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:15px;font-weight:600;color:${c}">${l}</div>
      <div style="font-size:11px;color:rgba(255,255,255,.35)">${p}%</div>
    </div>`).join('')}
  </div>
</div>`;

R.s2_1=()=>`
${SH('➗','เปรียบเทียบเศษส่วน (โต้ตอบ)','ปรับตัวเศษ/ส่วน — เห็นผลทันที')}
<div class="mc" style="margin-bottom:14px">
  <div class="g2">
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
        <div style="display:inline-flex;flex-direction:column;align-items:center;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:28px;font-weight:600;color:#22c55e;line-height:1.1">
          <span id="f_an" style="border-bottom:2.5px solid #22c55e;padding-bottom:2px;min-width:20px;text-align:center">3</span>
          <span id="f_ad" style="padding-top:2px;min-width:20px;text-align:center">4</span>
        </div>
        <div style="flex:1">
          <div class="ctrl" style="margin:3px 0"><span style="font-size:11px;color:rgba(255,255,255,.35);min-width:24px">เศษ</span><input type="range" min="1" max="11" value="3" id="an" oninput="uF()"><span id="an_v" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:#22c55e;min-width:16px">3</span></div>
          <div class="ctrl" style="margin:3px 0"><span style="font-size:11px;color:rgba(255,255,255,.35);min-width:24px">ส่วน</span><input type="range" min="2" max="12" value="4" id="ad" oninput="uF()"><span id="ad_v" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:#22c55e;min-width:16px">4</span></div>
        </div>
      </div>
      <div class="vbar"><div class="vfill" id="bA" style="background:#22c55e"></div></div>
      <div style="font-size:12px;color:rgba(255,255,255,.35);text-align:center;margin-top:3px" id="dA"></div>
    </div>
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
        <div style="display:inline-flex;flex-direction:column;align-items:center;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:28px;font-weight:600;color:#4f8ef7;line-height:1.1">
          <span id="f_bn" style="border-bottom:2.5px solid #4f8ef7;padding-bottom:2px;min-width:20px;text-align:center">2</span>
          <span id="f_bd" style="padding-top:2px;min-width:20px;text-align:center">3</span>
        </div>
        <div style="flex:1">
          <div class="ctrl" style="margin:3px 0"><span style="font-size:11px;color:rgba(255,255,255,.35);min-width:24px">เศษ</span><input type="range" min="1" max="11" value="2" id="bn" oninput="uF()"><span id="bn_v" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:#4f8ef7;min-width:16px">2</span></div>
          <div class="ctrl" style="margin:3px 0"><span style="font-size:11px;color:rgba(255,255,255,.35);min-width:24px">ส่วน</span><input type="range" min="2" max="12" value="3" id="bd" oninput="uF()"><span id="bd_v" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:13px;color:#4f8ef7;min-width:16px">3</span></div>
        </div>
      </div>
      <div class="vbar"><div class="vfill" id="bB" style="background:#4f8ef7"></div></div>
      <div style="font-size:12px;color:rgba(255,255,255,.35);text-align:center;margin-top:3px" id="dB"></div>
    </div>
  </div>
  <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(24px,4vw,42px);font-weight:600;text-align:center;margin:12px 0" id="cmpR"></div>
</div>
<div id="f2h" class="info-box"></div>`;

function uF(){
  const an=+el('an')?.value||3,ad=+el('ad')?.value||4,bn=+el('bn')?.value||2,bd=+el('bd')?.value||3;
  ['an','ad','bn','bd'].forEach(id=>{const v=el(id+'_v');if(v)v.textContent=el(id)?.value;});
  ['f_an','f_ad','f_bn','f_bd'].forEach((id,i)=>{const e=el(id);if(e)e.textContent=[an,ad,bn,bd][i];});
  const va=an/ad,vb=bn/bd,pa=Math.min(100,Math.round(va*100)),pb=Math.min(100,Math.round(vb*100));
  const bA=el('bA');if(bA){bA.style.width=pa+'%';bA.textContent=pa+'%';}
  const bB=el('bB');if(bB){bB.style.width=pb+'%';bB.textContent=pb+'%';}
  const dA=el('dA');if(dA)dA.textContent='= '+va.toFixed(4);
  const dB=el('dB');if(dB)dB.textContent='= '+vb.toFixed(4);
  const sym=va>vb?'>':va<vb?'<':'=';
  const r=el('cmpR');if(r)r.innerHTML=`<span style="color:#22c55e">${an}/${ad}</span>&nbsp;&nbsp;<span style="font-size:40px;color:rgba(255,255,255,.8)">${sym}</span>&nbsp;&nbsp;<span style="color:#4f8ef7">${bn}/${bd}</span>`;
  const L=lcm(ad,bd),h=el('f2h');
  if(h)h.textContent=`💡 ค.ร.น.(${ad},${bd})=${L} → ${an}/${ad}=${an*(L/ad)}/${L}, ${bn}/${bd}=${bn*(L/bd)}/${L} → เปรียบ ${an*(L/ad)} ${sym} ${bn*(L/bd)}`;
}

R.s2_2=()=>`
${SH('🔍','เปรียบเทียบเศษส่วน — 3 กรณี','กดกล่องเพื่อดูเฉลยทีละขั้น')}
${PC('c1','1','ตัวส่วนเท่ากัน','5/8 เปรียบกับ 3/8 — ตัวไหนมากกว่า?',
  SL(1,'สังเกต','ตัวส่วน = <strong>8</strong> เหมือนกัน → เปรียบ<strong>ตัวเศษ</strong>โดยตรง')+
  SL(2,'เปรียบ','5 &gt; 3')+
  SL('✓','คำตอบ','','<strong>5/8 &gt; 3/8</strong>','hl')+
  SL('💡','สรุป','ตัวส่วนเท่ากัน → ตัวเศษมากกว่า ค่ามากกว่า')
)}
${PC('c2','2','ตัวส่วนต่างกัน','3/4 เปรียบกับ 5/6 — ตัวไหนมากกว่า?',
  SL(1,'หา ค.ร.น.','พหุคูณ 4: 4,8,<strong>12</strong>... · พหุคูณ 6: 6,<strong>12</strong>... → ค.ร.น.=<strong>12</strong>')+
  SL(2,'แปลง 3/4','3×3/4×3 = <strong>9/12</strong>')+
  SL(3,'แปลง 5/6','5×2/6×2 = <strong>10/12</strong>')+
  SL(4,'เปรียบ','9 &lt; 10')+
  SL('✓','คำตอบ','','<strong>3/4 &lt; 5/6</strong>','hl')
)}
${PC('c3','3','จำนวนคละ','2¾ เปรียบกับ 2⅗ — ตัวไหนมากกว่า?',
  SL(1,'เปรียบส่วนเต็ม','ทั้งคู่มีส่วนเต็ม = 2 <strong>เท่ากัน</strong> → เปรียบส่วนเศษส่วน')+
  SL(2,'หา ค.ร.น.(4,5)','= <strong>20</strong>')+
  SL(3,'แปลง','3/4 = 15/20 · 3/5 = 12/20')+
  SL(4,'เปรียบ','15 &gt; 12')+
  SL('✓','คำตอบ','','<strong>2¾ &gt; 2⅗</strong>','hl')
)}`;

R.s2_3=()=>`
${SH('📖','โจทย์ประยุกต์เศษส่วน','บวก ลบ เปรียบเทียบ ในชีวิตจริง')}
${PC('fw1','1','บวกเศษส่วน','น้ำในถัง 3/4 เต็ม เทเพิ่มอีก 1/6 มีน้ำกี่ส่วน?',
  SL(1,'อ่านโจทย์','เพิ่มอีก → ใช้<strong>การบวก</strong>')+
  SL(2,'หา ค.ร.น.(4,6)','= <strong>12</strong>')+
  SL(3,'แปลงเศษส่วน','3/4 = 9/12 · 1/6 = 2/12')+
  SL(4,'บวก','9/12 + 2/12 = <strong>11/12</strong>')+
  SL('✓','คำตอบ','','มีน้ำ <strong>11/12</strong> ของถัง','hl')
)}
${PC('fw2','2','ลบเศษส่วน','ผ้า 1 เมตร ตัดไป 3/8 เมตร เหลือกี่เมตร?',
  SL(1,'อ่านโจทย์','ตัดออก → ใช้<strong>การลบ</strong>')+
  SL(2,'แปลง 1','1 = 8/8')+
  SL(3,'ลบ','8/8 − 3/8 = <strong>5/8</strong>')+
  SL('✓','คำตอบ','','เหลือผ้า <strong>5/8 เมตร</strong>','hl')
)}
${PC('fw3','3','เปรียบเทียบ','นักเรียน 3 คน ทำแบบฝึกหัดได้ 3/4, 2/3, 5/6 ของทั้งหมด ใครทำได้มากที่สุด?',
  SL(1,'หา ค.ร.น.(4,3,6)','= <strong>12</strong>')+
  SL(2,'แปลงทุกตัว','3/4=9/12 · 2/3=8/12 · 5/6=10/12')+
  SL(3,'เปรียบ','10 &gt; 9 &gt; 8')+
  SL('✓','คำตอบ','','คนที่ทำได้ <strong>5/6</strong> มากที่สุด','hl')
)}`;

/* drag-sort */
const ssS=[
  [{n:1,d:2},{n:1,d:3},{n:2,d:3},{n:3,d:4},{n:1,d:6}],
  [{n:3,d:5},{n:2,d:7},{n:4,d:9},{n:1,d:2},{n:5,d:6}],
  [{n:2,d:3},{n:3,d:8},{n:5,d:6},{n:1,d:4},{n:7,d:12}],
];
let ssSet=[],dragIdx=null;
R.s2_4=()=>`
${SH('🔀','เรียงลำดับเศษส่วน','ลากวางจากน้อยไปมาก')}
<div class="mc" style="margin-bottom:14px">
  <div style="font-size:13px;color:rgba(255,255,255,.4);margin-bottom:10px">ลากเศษส่วนมาวางในกรอบ จากน้อยสุด (ซ้าย) ไปมากสุด (ขวา)</div>
  <div id="ssS" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;min-height:56px;margin-bottom:12px"></div>
  <div style="font-size:11px;color:rgba(255,255,255,.25);text-align:center;margin-bottom:6px;letter-spacing:1px">น้อย ← วางที่นี่ → มาก</div>
  <div id="ssZ" style="min-height:64px;border:1.5px dashed rgba(34,197,94,.25);border-radius:12px;padding:8px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center"
    ondragover="event.preventDefault()" ondrop="dS(event)" onclick="if(tapSortSelected!==null){const c=el('ssS').querySelector('[data-i="'+tapSortSelected+'"]');if(c){c.style.border='';c.style.background='rgba(34,197,94,.06)';c.style.transform='';this.appendChild(c);tapSortSelected=null;const fb=el('ssFb');if(fb){fb.className='quiz-fb empty';fb.textContent='วางแล้ว! เลือกต่อ'}}}"></div>
  <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap">
    <button class="btn-p" onclick="ckS()">ตรวจคำตอบ ✓</button>
    <button class="btn-s" onclick="nSS()">ชุดใหม่ 🎲</button>
  </div>
</div>
<div class="quiz-fb empty" id="ssFb">ลากเศษส่วนทั้งหมดมาวางก่อน แล้วกดตรวจ</div>`;

function nSS(){
  ssSet=[...ssS[Math.floor(Math.random()*ssS.length)]].sort(()=>Math.random()-.5);
  const src=el('ssS');if(!src)return;
  src.innerHTML=ssSet.map((f,i)=>`<div draggable="true" data-i="${i}"
    ondragstart="dragIdx=${i};event.target.style.opacity='.4'" ondragend="event.target.style.opacity='1'"
    style="padding:9px 14px;border-radius:10px;border:1.5px solid rgba(34,197,94,.25);background:rgba(34,197,94,.06);cursor:grab;font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;text-align:center;color:#fff;user-select:none">
    <div style="border-bottom:2px solid #22c55e;padding-bottom:2px;min-width:18px">${f.n}</div>
    <div style="padding-top:2px;min-width:18px">${f.d}</div>
  </div>`).join('');
  const z=el('ssZ');if(z)z.innerHTML='';
  const fb=el('ssFb');if(fb){fb.className='quiz-fb empty';fb.textContent='ลากเศษส่วนทั้งหมดมาวางก่อน แล้วกดตรวจ';}
}
function dS(e){e.preventDefault();if(dragIdx===null)return;const chip=document.querySelector(`[data-i="${dragIdx}"]`);if(chip)el('ssZ').appendChild(chip);dragIdx=null;}
function ckS(){
  const chips=[...el('ssZ').querySelectorAll('[data-i]')];
  if(chips.length<ssSet.length){const fb=el('ssFb');if(fb){fb.className='quiz-fb no';fb.textContent='ยังวางไม่ครบ';}return;}
  const placed=chips.map(c=>ssSet[+c.dataset.i]),sorted=[...placed].sort((a,b)=>a.n/a.d-b.n/b.d);
  const ok=placed.every((f,i)=>f.n===sorted[i].n&&f.d===sorted[i].d);
  const fb=el('ssFb');if(fb){fb.className=`quiz-fb ${ok?'ok':'no'}`;fb.innerHTML=ok?'✅ ถูกต้องทั้งหมด! 🎉':'❌ ยังไม่ถูก — ลองแปลงเป็นทศนิยมแต่ละตัวก่อน';}
}

const q2b=[
  {q:'3/4 เทียบกับ 5/6 เป็นอย่างไร?',opts:['3/4 &gt; 5/6','เท่ากัน','3/4 &lt; 5/6','บอกไม่ได้'],ans:2,exp:'9/12 &lt; 10/12 → 3/4 &lt; 5/6'},
  {q:'ข้อใดเรียงจากน้อยไปมากถูกต้อง?',opts:['1/6, 1/4, 1/3','1/3, 1/4, 1/6','1/4, 1/6, 1/3','1/6, 1/3, 1/4'],ans:0,exp:'ค.ร.น.=12: 2&lt;3&lt;4 → 1/6&lt;1/4&lt;1/3'},
  {q:'น้ำ 3/4 ถัง + 1/6 ถัง = ?',opts:['4/10','11/12','9/10','4/12'],ans:1,exp:'ค.ร.น.=12: 9/12+2/12=11/12'},
  {q:'ผ้า 1 เมตร ตัดไป 3/8 เหลือ?',opts:['3/8','2/8','5/8','6/8'],ans:2,exp:'8/8 − 3/8 = 5/8'},
  {q:'1¾ เทียบกับ 1⅔?',opts:['1¾ &gt; 1⅔','เท่ากัน','1¾ &lt; 1⅔','บอกไม่ได้'],ans:0,exp:'ค.ร.น.=12: 9&gt;8 → 3/4&gt;2/3 → 1¾&gt;1⅔'},
  {q:'เศษส่วนใดมีค่าน้อยที่สุด?',opts:['2/3','3/4','4/5','5/6'],ans:0,exp:'2/3≈0.667 &lt; 0.75 &lt; 0.8 &lt; 0.833'},
];
R.s2_q=()=>{setTimeout(()=>initQ(q2b),40);return mkQ();};

/* ══════════════════════════════
   T3 — ทศนิยม
══════════════════════════════ */
const dp3C=['#f59e0b','#a855f7','#22c55e','#4f8ef7'];
const dp3L=['หน่วย','ทศ ต.1','ทศ ต.2','ทศ ต.3'];
let dp3D=[5,2,4,3];

R.s3_0=()=>`
${SH('📌','ทศนิยม','การคูณ การหาร + โจทย์ประยุกต์')}
<div class="g2" style="margin-bottom:16px">
  <div class="mc"><div class="mt">🔢 ค่าประจำหลัก</div>
    <div style="overflow-x:auto"><table class="tbl" style="margin-top:6px">
      <tr><th style="color:#f59e0b">หน่วย</th><th style="color:#a855f7">ทศ ต.1</th><th style="color:#22c55e">ทศ ต.2</th><th style="color:#4f8ef7">ทศ ต.3</th></tr>
      <tr><td>5</td><td style="color:#a855f7">2</td><td style="color:#22c55e">4</td><td style="color:#4f8ef7">3</td></tr>
      <tr><td style="font-size:11px;color:rgba(255,255,255,.35)">×1</td><td style="font-size:11px;color:#a855f7">×0.1</td><td style="font-size:11px;color:#22c55e">×0.01</td><td style="font-size:11px;color:#4f8ef7">×0.001</td></tr>
    </table></div>
    <div class="info-box" style="margin-top:8px;font-size:13px">5.243 = 5+2/10+4/100+3/1,000</div>
  </div>
  ${IC('🔑 กฎสำคัญ','×10 → เลื่อนจุดขวา 1<br>×100 → เลื่อนขวา 2<br>÷10 → เลื่อนจุดซ้าย 1<br>÷100 → เลื่อนซ้าย 2<br><br><strong>คูณ:</strong> นับตำแหน่งรวมกัน<br><strong>หาร:</strong> คูณให้ตัวหารเป็นเต็ม')}
</div>`;

R.s3_1=()=>`
${SH('📌','ค่าประจำหลักทศนิยม (โต้ตอบ)','กดที่ช่องเพื่อเปลี่ยนค่า')}
<div class="mc" style="margin-bottom:14px">
  <div class="place-row" id="dp3r"></div>
  <div style="text-align:center">
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(30px,5vw,50px);font-weight:600;color:#f59e0b" id="dp3v"></div>
    <div style="font-size:13px;color:rgba(255,255,255,.35);margin-top:5px" id="dp3e"></div>
  </div>
</div>
<div class="g3">
  ${[['3.14 × 10','31.4','เลื่อนจุดขวา 1'],['3.14 × 100','314','เลื่อนจุดขวา 2'],['3.14 ÷ 10','0.314','เลื่อนจุดซ้าย 1']].map(([q,a,h])=>`
  <div class="mc"><div class="mx" style="font-size:12px;color:rgba(255,255,255,.4);margin-bottom:4px">${q}</div>
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:22px;font-weight:600;color:#f59e0b">= ${a}</div>
    <div class="mx" style="font-size:11px;color:rgba(255,255,255,.3);margin-top:3px">${h}</div>
  </div>`).join('')}
</div>`;

function rDP3(){
  const row=el('dp3r');if(!row)return;
  let h='';
  dp3D.forEach((d,i)=>{
    if(i===1)h+=`<div class="dot-sep">.</div>`;
    h+=`<div class="pblock" onclick="dp3D[${i}]=(dp3D[${i}]+1)%10;rDP3()">
      <div class="pblock-box" style="background:${dp3C[i]}22;border-color:${dp3C[i]};color:${dp3C[i]};font-size:26px">${d}</div>
      <div class="pblock-lbl" style="color:${dp3C[i]}">${dp3L[i]}</div>
    </div>`;
  });
  row.innerHTML=h;
  const val=dp3D[0]+dp3D[1]*.1+dp3D[2]*.01+dp3D[3]*.001;
  const v=el('dp3v');if(v)v.textContent=val.toFixed(3);
  const e=el('dp3e');if(e)e.textContent=`= ${dp3D[0]} + ${dp3D[1]}/10 + ${dp3D[2]}/100 + ${dp3D[3]}/1,000`;
}

R.s3_2=()=>`
${SH('✖️','การคูณทศนิยม','3 ตัวอย่าง — กดกล่องเพื่อดูเฉลยทีละขั้น')}
${PC('dm1','1','ทศนิยม × ทศนิยม','2.4 × 1.3 = ?',
  SL(1,'นับตำแหน่ง','2.4 มี <strong>1</strong> ตำแหน่ง · 1.3 มี <strong>1</strong> ตำแหน่ง → รวม <strong>2</strong> ตำแหน่ง')+
  SL(2,'คูณเหมือนเต็ม','24 × 13 = <strong>312</strong>')+
  SL(3,'นับจุดจากขวา 2 ตำแหน่ง','312 → <strong>3.12</strong>')+
  SL('✓','คำตอบ','','2.4 × 1.3 = <strong>3.12</strong>','hl')
)}
${PC('dm2','2','3 ตำแหน่งรวม','0.35 × 0.4 = ?',
  SL(1,'นับตำแหน่ง','0.35 มี <strong>2</strong> · 0.4 มี <strong>1</strong> → รวม <strong>3</strong>')+
  SL(2,'คูณเต็ม','35 × 4 = <strong>140</strong>')+
  SL(3,'นับจุด 3 ตำแหน่ง','140 → 0<strong>.</strong>140 = <strong>0.14</strong>')+
  SL('✓','คำตอบ','','0.35 × 0.4 = <strong>0.14</strong>','hl')
)}
${PC('dm3','3','โจทย์ประยุกต์','แอปเปิ้ล 45.50 บาท/กก. ซื้อ 2.5 กก. จ่ายกี่บาท?',
  SL(1,'นับตำแหน่ง','45.50 มี 2 · 2.5 มี 1 → รวม <strong>3</strong>')+
  SL(2,'คูณเต็ม','4550 × 25 = <strong>113,750</strong>')+
  SL(3,'นับจุด 3 ตำแหน่ง','113,750 → 113<strong>.</strong>750 = <strong>113.75</strong>')+
  SL('✓','คำตอบ','','จ่าย <strong>113.75 บาท</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">ลองคำนวณเอง</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:8px">
    <input type="number" id="mA" value="2.4" step="0.1" style="width:88px;font-size:18px" oninput="uMul()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">×</span>
    <input type="number" id="mB" value="1.3" step="0.1" style="width:88px;font-size:18px" oninput="uMul()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">=</span>
    <span id="mRes" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:30px;font-weight:600;color:#f59e0b"></span>
  </div>
  <div id="mDet" style="text-align:center;font-size:12px;color:rgba(255,255,255,.35);margin-top:6px"></div>
</div>`;

function uMul(){
  const a=parseFloat(el('mA')?.value||0),b=parseFloat(el('mB')?.value||0);
  const da=cdp(el('mA')?.value),db=cdp(el('mB')?.value),tot=da+db;
  const res=(a*b).toFixed(tot);
  const r=el('mRes');if(r)r.textContent=parseFloat(res);
  const d=el('mDet');if(d)d.innerHTML=`ทศนิยม: ${da}+${db} = <strong style="color:#f59e0b">${tot}</strong> ตำแหน่ง`;
}

R.s3_3=()=>`
${SH('➗','การหารทศนิยม','3 ตัวอย่าง — แปลงตัวหารเป็นจำนวนเต็มก่อน')}
${PC('dd1','1','หารด้วย 0.3','7.8 ÷ 0.3 = ?',
  SL(1,'ตัวหาร 0.3','มีทศนิยม <strong>1</strong> ตำแหน่ง → คูณทั้งคู่ด้วย <strong>10</strong>')+
  SL(2,'หลังคูณ','7.8×10=<strong>78</strong> · 0.3×10=<strong>3</strong>')+
  SL(3,'หาร','78 ÷ 3 = <strong>26</strong>')+
  SL('✓','คำตอบ','','7.8 ÷ 0.3 = <strong>26</strong>','hl')
)}
${PC('dd2','2','หารด้วย 0.06','0.48 ÷ 0.06 = ?',
  SL(1,'ตัวหาร 0.06','มีทศนิยม <strong>2</strong> ตำแหน่ง → คูณทั้งคู่ด้วย <strong>100</strong>')+
  SL(2,'หลังคูณ','0.48×100=<strong>48</strong> · 0.06×100=<strong>6</strong>')+
  SL(3,'หาร','48 ÷ 6 = <strong>8</strong>')+
  SL('✓','คำตอบ','','0.48 ÷ 0.06 = <strong>8</strong>','hl')
)}
${PC('dd3','3','โจทย์ประยุกต์','เชือก 15.6 เมตร ตัดท่อนละ 0.8 เมตร ได้กี่ท่อน เหลือกี่เมตร?',
  SL(1,'อ่านโจทย์','แบ่งเท่าๆ กัน → ใช้<strong>การหาร</strong>')+
  SL(2,'คูณด้วย 10','15.6÷0.8 = 156÷8')+
  SL(3,'หาร','156 ÷ 8 = <strong>19</strong> เศษ 4')+
  SL(4,'แปลงเศษ','เศษ 4 ÷ 10 = <strong>0.4 เมตร</strong>')+
  SL('✓','คำตอบ','','ได้ <strong>19 ท่อน</strong> เหลือ <strong>0.4 เมตร</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">ลองคำนวณเอง</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:8px">
    <input type="number" id="dA" value="7.8" step="0.1" style="width:88px;font-size:18px" oninput="uDiv()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">÷</span>
    <input type="number" id="dB" value="0.3" step="0.1" min="0.1" style="width:88px;font-size:18px" oninput="uDiv()">
    <span style="font-size:26px;color:rgba(255,255,255,.4)">=</span>
    <span id="dRes" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:30px;font-weight:600;color:#f59e0b"></span>
  </div>
  <div id="dDet" style="text-align:center;font-size:12px;color:rgba(255,255,255,.35);margin-top:6px"></div>
</div>`;

function uDiv(){
  const a=parseFloat(el('dA')?.value||0),b=parseFloat(el('dB')?.value||0.1);
  const db=cdp(el('dB')?.value),mult=Math.pow(10,db),res=+(a/b).toFixed(4);
  const r=el('dRes');if(r)r.textContent=res;
  const d=el('dDet');if(d)d.innerHTML=`คูณด้วย ${Math.round(mult)}: ${parseFloat((a*mult).toFixed(6))} ÷ ${Math.round(b*mult)} = <strong style="color:#f59e0b">${res}</strong>`;
}

R.s3_4=()=>`
${SH('📖','โจทย์ประยุกต์ทศนิยม','3 โจทย์ชีวิตจริง')}
${PC('dw1','1','น้ำมัน','รถวิ่ง 100 กม. ใช้น้ำมัน 6.5 ลิตร ถัง 45.5 ลิตร วิ่งได้กี่กม.?',
  SL(1,'หาอัตรา','45.5 ÷ 6.5 = 455÷65 = <strong>7</strong> (เทียบเป็น 7 รอบ × 100 กม.)')+
  SL(2,'คูณ','7 × 100 = <strong>700 กม.</strong>')+
  SL('✓','คำตอบ','','วิ่งได้ <strong>700 กิโลเมตร</strong>','hl')
)}
${PC('dw2','2','ซื้อของ','ซื้อผัก 12.50 บาท 3 กก. กับเนื้อ 85.75 บาท 1.5 กก. จ่ายทั้งหมดเท่าไร?',
  SL(1,'คิดผัก','12.50 × 3 = <strong>37.50 บาท</strong>')+
  SL(2,'คิดเนื้อ','85.75 × 1.5 → 8575×15=128,625 → <strong>128.625 บาท</strong>')+
  SL(3,'รวม','37.50 + 128.625 = <strong>166.125 บาท</strong>')+
  SL('✓','คำตอบ','','จ่ายทั้งหมด <strong>166.13 บาท</strong>','hl')
)}
${PC('dw3','3','ก่อสร้าง','ท่อ 12.4 เมตร ตัดเป็น 4 ท่อนเท่าๆ กัน แต่ละท่อนยาวกี่เมตร?',
  SL(1,'ตั้งหาร','12.4 ÷ 4 = ?')+
  SL(2,'คูณ 10','124 ÷ 4 = <strong>31</strong>')+
  SL(3,'เลื่อนจุด','31 ÷ 10 = <strong>3.1</strong>')+
  SL('✓','คำตอบ','','แต่ละท่อนยาว <strong>3.1 เมตร</strong>','hl')
)}`;

const q3b=[
  {q:'0.6 × 0.7 = ?',opts:['0.042','0.42','4.2','42'],ans:1,exp:'6×7=42, ทศนิยมรวม 2 → 0.42'},
  {q:'8.4 ÷ 0.7 = ?',opts:['1.2','12','120','0.12'],ans:1,exp:'84÷7=12 (×10 ทั้งคู่)'},
  {q:'3.14 × 100 = ?',opts:['0.314','31.4','314','3140'],ans:2,exp:'เลื่อนจุดขวา 2 → 314'},
  {q:'0.48 ÷ 0.06 = ?',opts:['0.8','8','80','800'],ans:1,exp:'48÷6=8 (×100 ทั้งคู่)'},
  {q:'แอปเปิ้ล 45.50 บาท/กก. ซื้อ 2.5 กก. จ่าย?',opts:['90.50','113.75','91.00','113.00'],ans:1,exp:'4550×25=113750 ÷1000=113.75 บาท'},
  {q:'เชือก 15.6 ม. ตัด 0.8 ม. ได้กี่ท่อน?',opts:['18','19','20','21'],ans:1,exp:'156÷8=19 ท่อน เศษ 0.4'},
];
R.s3_q=()=>{setTimeout(()=>initQ(q3b),40);return mkQ();};

/* ══════════════════════════════
   T4 — อัตราส่วน
══════════════════════════════ */
R.s4_0=()=>`
${SH('⚖️','อัตราส่วนและมาตราส่วน','สัดส่วน · เทียบบัญญัติไตรยางค์ · แผนที่')}
<div class="g2" style="margin-bottom:16px">
  ${IC('📋 อัตราส่วน a:b','บอกความสัมพันธ์ระหว่างสองปริมาณ<br><br>น้ำตาล:แป้ง = <strong>2:3</strong><br>ทุก 2 ส่วนน้ำตาล มีแป้ง 3 ส่วน')}
  ${IC('🔑 สูตรสำคัญ','<strong>อย่างต่ำ:</strong> หาร ห.ร.ม.<br><strong>สัดส่วน:</strong> a:b=c:d → a×d=b×c<br><strong>มาตราส่วน 1:n</strong><br>ระยะจริง = ระยะแผนที่ × n')}
</div>
<div class="mc">
  <div class="mt">อัตราส่วน 2:3</div>
  <div class="rbar" style="margin-top:10px"><div class="rseg" style="width:40%;background:#a855f7">น้ำตาล 2</div><div class="rseg" style="width:60%;background:#4f8ef7">แป้ง 3</div></div>
  <div class="g3" style="margin-top:10px">
    ${[['🍳 อาหาร','แป้ง:น้ำ = 2:3'],['🗺️ แผนที่','1 ซม. = 1 กม.'],['🧱 ก่อสร้าง','ปูน:ทราย = 1:3']].map(([e,l])=>`<div style="padding:10px;background:rgba(255,255,255,.04);border-radius:10px;text-align:center"><div style="font-size:20px;margin-bottom:3px">${e}</div><div style="font-size:12px;color:#a855f7">${l}</div></div>`).join('')}
  </div>
</div>`;

R.s4_1=()=>`
${SH('⚖️','อัตราส่วน (โต้ตอบ)','ปรับ A:B เห็นสัดส่วนทันที')}
<div class="mc" style="margin-bottom:14px">
  <div class="ctrl"><div class="ctrl-l">A</div><input type="range" min="1" max="10" value="3" step="1" id="rA" oninput="uR()"><div class="ctrl-v" id="vrA" style="color:#a855f7">3</div></div>
  <div class="ctrl"><div class="ctrl-l">B</div><input type="range" min="1" max="10" value="2" step="1" id="rB" oninput="uR()"><div class="ctrl-v" id="vrB" style="color:#4f8ef7">2</div></div>
  <div class="rbar" id="rVis" style="margin-top:14px"></div>
  <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(18px,2.5vw,26px);text-align:center;margin-top:10px" id="rEq"></div>
  <div style="font-size:12px;color:rgba(255,255,255,.35);text-align:center;margin-top:6px" id="rInf"></div>
</div>
<div class="info-box" id="rRead"></div>`;

function uR(){
  const a=+el('rA')?.value||3,b=+el('rB')?.value||2;
  const vrA=el('vrA');if(vrA)vrA.textContent=a;
  const vrB=el('vrB');if(vrB)vrB.textContent=b;
  const tot=a+b,pa=Math.round(a/tot*100);
  const rv=el('rVis');if(rv)rv.innerHTML=`<div class="rseg" style="width:${pa}%;background:#a855f7">${a}</div><div class="rseg" style="width:${100-pa}%;background:#4f8ef7">${b}</div>`;
  const g=gcd(a,b);
  const eq=el('rEq');if(eq)eq.innerHTML=`<span style="color:#a855f7">${a}</span> : <span style="color:#4f8ef7">${b}</span> &nbsp;=&nbsp; <span style="color:#a855f7">${a/g}</span> : <span style="color:#4f8ef7">${b/g}</span>`;
  const inf=el('rInf');if(inf)inf.textContent=`A=${pa}% · B=${100-pa}% · รวม ${tot} ส่วน · ห.ร.ม.=${g}`;
  const rd=el('rRead');if(rd)rd.innerHTML=`💡 ใน <strong>${tot} ส่วน</strong> ทั้งหมด → A มี <strong>${a} ส่วน</strong> (${pa}%) · B มี <strong>${b} ส่วน</strong> (${100-pa}%)<br>รูปอย่างต่ำ: <strong>${a/g}:${b/g}</strong>`;
}

R.s4_2=()=>`
${SH('🔢','อัตราส่วนที่เท่ากันและสัดส่วน','กดกล่องเพื่อดูเฉลยทีละขั้น')}
<div class="mc" style="margin-bottom:14px">
  <div class="mt">ปรับอัตราส่วน — ดูอัตราส่วนที่เท่ากัน</div>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;margin:10px 0">
    <input type="number" min="1" max="20" value="2" id="eN" style="width:52px;font-size:17px" oninput="uE()">
    <span style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:20px;color:rgba(255,255,255,.35)">:</span>
    <input type="number" min="1" max="20" value="3" id="eD" style="width:52px;font-size:17px" oninput="uE()">
  </div>
  <div id="eqL" style="display:flex;gap:7px;flex-wrap:wrap;justify-content:center;align-items:center"></div>
  <div id="eqH" style="margin-top:10px;font-size:12px;color:rgba(255,255,255,.35);text-align:center"></div>
</div>
${PC('eq1','1','หาค่า □','2:3 = □:12 — หา □',
  SL(1,'ตั้งสมการ','3 × □ = 2 × 12 = 24')+
  SL(2,'แก้','□ = 24 ÷ 3 = <strong>8</strong>')+
  SL('✓','คำตอบ','','<strong>□ = 8</strong> (2:3 = 8:12 ✓)','hl')+
  SL('💡','เคล็ดลับ','3 × ? = 12 → ×4 ดังนั้น 2 × 4 = 8')
)}
${PC('eq2','2','โจทย์ประยุกต์','สีทา น้ำมัน:สี = 4:1 ต้องการสี 3 ลิตร ใช้น้ำมันกี่ลิตร?',
  SL(1,'ตั้งสัดส่วน','4:1 = □:3')+
  SL(2,'แก้','1 × □ = 4 × 3 → □ = 12')+
  SL('✓','คำตอบ','','ใช้น้ำมัน <strong>12 ลิตร</strong>','hl')
)}`;

function uE(){
  const n=Math.max(1,+el('eN')?.value||1),d=Math.max(1,+el('eD')?.value||1);
  const eL=el('eqL');if(!eL)return;
  eL.innerHTML=[1,2,3,4,5,6].map((m,i)=>`
    ${i>0?'<span style="font-size:16px;color:rgba(255,255,255,.18)">=</span>':''}
    <div style="background:${m===1?'rgba(168,85,247,.15)':'rgba(255,255,255,.04)'};border:1.5px solid ${m===1?'#a855f7':'rgba(255,255,255,.08)'};border-radius:10px;padding:10px 13px;text-align:center;min-width:58px">
      <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:${m===1?'#a855f7':'rgba(255,255,255,.8)'};border-bottom:2px solid currentColor;padding-bottom:2px">${n*m}</div>
      <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:${m===1?'#a855f7':'rgba(255,255,255,.8)'};padding-top:2px">${d*m}</div>
      <div style="font-size:10px;color:rgba(255,255,255,.22);margin-top:2px">×${m}</div>
    </div>`).join('');
  const g=gcd(n,d),h=el('eqH');if(h)h.textContent=`ทุกคู่มีค่าเท่ากัน · รูปอย่างต่ำ: ${n/g}:${d/g} (÷ ห.ร.ม.=${g})`;
}

R.s4_3=()=>`
${SH('📐','โจทย์สัดส่วน','3 ตัวอย่าง — เทียบบัญญัติไตรยางค์')}
${PC('p1','1','ส่วนผสมอาหาร','แป้ง:น้ำตาล = 3:2 ถ้าใช้แป้ง 150 กรัม ต้องใช้น้ำตาลกี่กรัม?',
  SL(1,'ตั้งสัดส่วน','3:2 = 150:□')+
  SL(2,'แก้','3 × □ = 2 × 150 → □ = 300 ÷ 3 = <strong>100</strong>')+
  SL('✓','คำตอบ','','ต้องใช้น้ำตาล <strong>100 กรัม</strong>','hl')
)}
${PC('p2','2','ปากกา','ซื้อปากกา 4 ด้าม ราคา 60 บาท ถ้าต้องการ 10 ด้าม ต้องจ่ายเท่าไร?',
  SL(1,'ตั้งสัดส่วน','4:60 = 10:□')+
  SL(2,'แก้','4 × □ = 60 × 10 → □ = 600 ÷ 4 = <strong>150</strong>')+
  SL('✓','คำตอบ','','จ่าย <strong>150 บาท</strong>','hl')
)}
${PC('p3','3','น้ำมัน','รถ 5 คัน ใช้น้ำมัน 40 ลิตร รถ 8 คัน ใช้น้ำมันกี่ลิตร?',
  SL(1,'ตั้งสัดส่วน','5:40 = 8:□')+
  SL(2,'แก้','5 × □ = 40 × 8 → □ = 320 ÷ 5 = <strong>64</strong>')+
  SL('✓','คำตอบ','','ใช้น้ำมัน <strong>64 ลิตร</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">คำนวณสัดส่วน a:b = c:□</div>
  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:8px">
    <input type="number" id="pr1" value="3" min="1" style="width:58px;font-size:17px" oninput="uPr()">
    <span style="color:rgba(255,255,255,.35);font-size:18px">:</span>
    <input type="number" id="pr2" value="2" min="1" style="width:58px;font-size:17px" oninput="uPr()">
    <span style="color:rgba(255,255,255,.35);font-size:18px">=</span>
    <input type="number" id="pr3" value="150" min="1" style="width:72px;font-size:17px" oninput="uPr()">
    <span style="color:rgba(255,255,255,.35);font-size:18px">:</span>
    <span id="pr4" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:26px;font-weight:600;color:#a855f7"></span>
  </div>
</div>`;
function uPr(){const a=+el('pr1')?.value||1,b=+el('pr2')?.value||1,c=+el('pr3')?.value||1;const r=el('pr4');if(r)r.textContent=+(b*c/a).toFixed(4).replace(/\.?0+$/,'');}

R.s4_4=()=>`
${SH('🗺️','มาตราส่วน','3 ตัวอย่าง + เครื่องคำนวณ')}
${PC('sc1','1','มาตราส่วน 1:100,000','วัดในแผนที่ 4.5 ซม. ระยะจริงกี่กม.?',
  SL(1,'สูตร','ระยะจริง = ระยะแผนที่ × ตัวส่วน')+
  SL(2,'คำนวณ','4.5 × 100,000 = 450,000 ซม.')+
  SL(3,'แปลงหน่วย','450,000 ÷ 100,000 = <strong>4.5 กม.</strong>')+
  SL('✓','คำตอบ','','ระยะจริง <strong>4.5 กิโลเมตร</strong>','hl')
)}
${PC('sc2','2','โจทย์กลับ','สนาม 100 เมตร มาตราส่วน 1:500 ในแบบแปลนยาวกี่ซม.?',
  SL(1,'แปลง','100 ม. = 10,000 ซม.')+
  SL(2,'หาร','10,000 ÷ 500 = <strong>20 ซม.</strong>')+
  SL('✓','คำตอบ','','ในแบบแปลนยาว <strong>20 ซม.</strong>','hl')
)}
${PC('sc3','3','แบบแปลนบ้าน','ห้องนอน 1:100 กว้าง 3.5 ซม. ยาว 4 ซม. ห้องจริงขนาดเท่าไร?',
  SL(1,'กว้างจริง','3.5 × 100 = 350 ซม. = <strong>3.5 ม.</strong>')+
  SL(2,'ยาวจริง','4 × 100 = 400 ซม. = <strong>4 ม.</strong>')+
  SL('✓','คำตอบ','','ห้องนอน <strong>3.5 × 4 เมตร</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">เครื่องคำนวณมาตราส่วน</div>
  <div class="ctrl" style="margin-top:8px"><div class="ctrl-l">มาตราส่วน 1:</div><input type="range" min="1000" max="500000" value="50000" step="1000" id="scN" oninput="uSc()"><div class="ctrl-v" id="vscN" style="font-size:16px">50,000</div></div>
  <div class="ctrl"><div class="ctrl-l">ระยะแผนที่</div><input type="range" min="1" max="20" value="5" step="0.5" id="scD" oninput="uSc()"><div class="ctrl-v" id="vscD">5 ซม.</div></div>
  <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:clamp(24px,4vw,40px);font-weight:600;color:#a855f7;text-align:center;margin-top:10px" id="scRes"></div>
  <div style="font-size:12px;color:rgba(255,255,255,.35);text-align:center;margin-top:4px" id="scCalc"></div>
</div>`;

function uSc(){
  const sn=+el('scN')?.value||50000,md=+el('scD')?.value||5;
  const vN=el('vscN');if(vN)vN.textContent=sn.toLocaleString();
  const vD=el('vscD');if(vD)vD.textContent=md+' ซม.';
  const realCm=md*sn,realKm=+(realCm/100000).toFixed(2);
  const r=el('scRes');if(r)r.textContent=realKm+' กม.';
  const c=el('scCalc');if(c)c.textContent=`${md} ซม. × ${sn.toLocaleString()} = ${fmt(realCm)} ซม. = ${realKm} กม.`;
}

const q4b=[
  {q:'ลูกแดง 6 น้ำเงิน 4 — อัตราส่วนอย่างต่ำ?',opts:['3:2','2:3','6:10','4:6'],ans:0,exp:'6:4 ÷ 2 = 3:2'},
  {q:'มาตราส่วน 1:200,000 วัดได้ 3 ซม. ระยะจริง?',opts:['6 กม.','600 ม.','0.6 กม.','60 กม.'],ans:0,exp:'3×200,000=600,000ซม.=6กม.'},
  {q:'2:5 = □:20 — □ เท่ากับ?',opts:['4','8','10','6'],ans:1,exp:'5×4=20 → 2×4=8'},
  {q:'แป้ง:น้ำตาล=3:2 ใช้แป้ง 120 กรัม ต้องใช้น้ำตาลกี่กรัม?',opts:['80','90','60','180'],ans:0,exp:'2×120/3=80 กรัม'},
  {q:'มาตราส่วน 1:500 วัดได้ 8 ซม. ระยะจริง?',opts:['4 ม.','40 ม.','400 ม.','0.4 ม.'],ans:1,exp:'8×500=4,000ซม.=40ม.'},
  {q:'ซื้อปากกา 4 ด้าม 60 บาท 10 ด้ามราคา?',opts:['120','150','100','240'],ans:1,exp:'60×10/4=150 บาท'},
];
R.s4_q=()=>{setTimeout(()=>initQ(q4b),40);return mkQ();};

/* ══════════════════════════════
   T5 — ร้อยละ
══════════════════════════════ */
R.s5_0=()=>`
${SH('💯','ร้อยละ','แปลงหน่วย · ส่วนลด · กำไร/ขาดทุน · โจทย์ชีวิตจริง')}
<div class="g2" style="margin-bottom:16px">
  <div class="mc"><div class="mt">📊 ร้อยละ = ส่วนของ 100</div>
    <div class="mx">75% = 75 ใน 100 ส่วน<br>= <strong>75/100 = 3/4 = 0.75</strong></div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:10px">
      <div class="pct-circle"><svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/><circle cx="60" cy="60" r="48" fill="none" stroke="#ef4444" stroke-width="12" stroke-dasharray="301" stroke-dashoffset="75" stroke-linecap="round"/></svg><div class="pct-num" style="color:#ef4444;font-size:20px">75%</div></div>
      <div style="font-size:13px;color:rgba(255,255,255,.5)">= 3/4<br>= 0.75<br>= 75 ส่วนจาก 100</div>
    </div>
  </div>
  ${IC('🔑 สูตรสำคัญ','<strong>x% ของ n</strong> = n × x ÷ 100<br><br><strong>% จากจำนวน</strong><br>= (ส่วน ÷ ทั้งหมด) × 100<br><br><strong>% กำไร/ขาดทุน</strong><br>= (ขาย−ทุน) ÷ ทุน × 100')}
</div>`;

R.s5_1=()=>`
${SH('🔄','แปลงหน่วย (โต้ตอบ)','ร้อยละ ↔ เศษส่วน ↔ ทศนิยม')}
<div class="mc" style="margin-bottom:14px">
  <div class="ctrl"><div class="ctrl-l">ร้อยละ</div><input type="range" min="0" max="100" value="75" step="1" id="pSl" oninput="uC5()"><div class="ctrl-v" id="pSlV" style="font-size:22px">75%</div></div>
  <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:14px">
    <div class="pct-circle">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/>
        <circle cx="60" cy="60" r="48" fill="none" id="pArc" stroke="#ef4444" stroke-width="12" stroke-dasharray="301" stroke-dashoffset="75" stroke-linecap="round" style="transform:rotate(-90deg);transform-origin:60px 60px"/>
      </svg>
      <div class="pct-num" id="pNum" style="font-size:20px">75%</div>
    </div>
    <div id="cBoxes" style="display:flex;flex-direction:column;gap:10px"></div>
  </div>
</div>
${PC('cv1','1','วิธีแปลง','ขั้นตอนแปลงหน่วย',
  SL(1,'ร้อยละ → เศษส่วน','เขียนเป็น /100 แล้วทำให้อย่างต่ำ<br>75% = 75/100 = <strong>3/4</strong>')+
  SL(2,'ร้อยละ → ทศนิยม','หาร 100 (เลื่อนจุดซ้าย 2 ตำแหน่ง)<br>75% ÷ 100 = <strong>0.75</strong>')+
  SL(3,'ทศนิยม → ร้อยละ','คูณ 100<br>0.35 × 100 = <strong>35%</strong>')
)}`;

function uC5(){
  const p=+el('pSl')?.value||0;
  const pV=el('pSlV');if(pV)pV.textContent=p+'%';
  const pN=el('pNum');if(pN)pN.textContent=p+'%';
  const arc=el('pArc');if(arc){const c=2*Math.PI*48;arc.style.strokeDasharray=c;arc.style.strokeDashoffset=c*(1-p/100);}
  const gF=(a,b)=>b===0?a:gF(b,a%b);const g=gF(p||1,100);
  const fs=p?(p/g)+'/'+(100/g):'0/1';const dec=(p/100).toFixed(4);
  const cb=el('cBoxes');
  if(cb)cb.innerHTML=`
    <div style="padding:11px 18px;background:rgba(239,68,68,.1);border:1.5px solid rgba(239,68,68,.3);border-radius:10px;text-align:center;min-width:100px"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:24px;font-weight:600;color:#ef4444">${p}%</div><div style="font-size:11px;color:rgba(255,255,255,.35)">ร้อยละ</div></div>
    <div style="padding:11px 18px;background:rgba(245,158,11,.1);border:1.5px solid rgba(245,158,11,.3);border-radius:10px;text-align:center;min-width:100px"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:20px;font-weight:600;color:#f59e0b">${fs}</div><div style="font-size:11px;color:rgba(255,255,255,.35)">เศษส่วน</div></div>
    <div style="padding:11px 18px;background:rgba(34,197,94,.1);border:1.5px solid rgba(34,197,94,.3);border-radius:10px;text-align:center;min-width:100px"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:24px;font-weight:600;color:#22c55e">${parseFloat(dec)}</div><div style="font-size:11px;color:rgba(255,255,255,.35)">ทศนิยม</div></div>`;
}

R.s5_2=()=>`
${SH('🔍','หาร้อยละของจำนวน','3 ตัวอย่าง + เครื่องคำนวณ')}
${PC('fv1','1','x% ของ n','30% ของ 500 เท่ากับเท่าไร?',
  SL(1,'สูตร','n × x ÷ 100 = 500 × 30 ÷ 100')+
  SL(2,'คำนวณ','= 500 × 0.30 = <strong>150</strong>')+
  SL('✓','คำตอบ','','30% ของ 500 = <strong>150</strong>','hl')
)}
${PC('fv2','2','หาร้อยละ','40 คือกี่เปอร์เซ็นต์ของ 200?',
  SL(1,'สูตร','(40 ÷ 200) × 100')+
  SL(2,'คำนวณ','= 0.2 × 100 = <strong>20%</strong>')+
  SL('✓','คำตอบ','','40 คือ <strong>20%</strong> ของ 200','hl')
)}
${PC('fv3','3','หาจำนวน','25% ของจำนวนหนึ่งเท่ากับ 60 จำนวนนั้นคือ?',
  SL(1,'สูตร','จำนวน = ผล ÷ (x/100) = 60 ÷ 0.25')+
  SL(2,'คำนวณ','= 60 × 100 ÷ 25 = <strong>240</strong>')+
  SL('✓','คำตอบ','','จำนวนนั้นคือ <strong>240</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">คำนวณเอง</div>
  <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:8px">
    <input type="number" id="fA" value="30" min="0" max="100" style="width:66px;font-size:17px" oninput="uFn()">
    <span style="font-size:17px;color:rgba(255,255,255,.4)">% ของ</span>
    <input type="number" id="fB" value="500" min="1" style="width:84px;font-size:17px" oninput="uFn()">
    <span style="font-size:17px;color:rgba(255,255,255,.4)">=</span>
    <span id="fRes" style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:28px;font-weight:600;color:#ef4444"></span>
  </div>
</div>`;
function uFn(){const a=+el('fA')?.value||0,b=+el('fB')?.value||1;const r=el('fRes');if(r)r.textContent=+(a*b/100).toFixed(4).replace(/\.?0+$/,'');}

R.s5_3=()=>`
${SH('🏷️','ส่วนลดและภาษี','3 ตัวอย่าง + เครื่องคำนวณ')}
${PC('dv1','1','ส่วนลด','เสื้อราคา 800 บาท ลด 20% จ่ายกี่บาท?',
  SL(1,'หาส่วนลด','800 × 20/100 = <strong>160 บาท</strong>')+
  SL(2,'หาราคาจ่าย','800 − 160 = <strong>640 บาท</strong>')+
  SL('✓','คำตอบ','','จ่าย <strong>640 บาท</strong>','hl')+
  SL('💡','สูตรลัด','800 × (1−0.20) = 800 × 0.80 = 640 ✓')
)}
${PC('dv2','2','ภาษี VAT','อาหาร 1,000 บาท + VAT 7% จ่ายทั้งหมดเท่าไร?',
  SL(1,'หา VAT','1,000 × 7/100 = <strong>70 บาท</strong>')+
  SL(2,'รวม','1,000 + 70 = <strong>1,070 บาท</strong>')+
  SL('✓','คำตอบ','','จ่าย <strong>1,070 บาท</strong>','hl')+
  SL('💡','สูตรลัด','1,000 × 1.07 = 1,070 ✓')
)}
${PC('dv3','3','ลดแล้ว + VAT','สินค้า 500 บาท ลด 10% แล้วบวก VAT 7% จ่ายเท่าไร?',
  SL(1,'ราคาหลังลด','500 × (1−0.10) = 500 × 0.90 = <strong>450 บาท</strong>')+
  SL(2,'บวก VAT','450 × 1.07 = <strong>481.50 บาท</strong>')+
  SL('✓','คำตอบ','','จ่ายทั้งหมด <strong>481.50 บาท</strong>','hl')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">เครื่องคำนวณส่วนลด + VAT</div>
  <div class="ctrl" style="margin-top:8px"><div class="ctrl-l">ราคา (฿)</div><input type="range" min="100" max="5000" value="1200" step="100" id="bpSl" oninput="uD5()"><div class="ctrl-v" id="bpV">1,200</div></div>
  <div class="ctrl"><div class="ctrl-l">ส่วนลด %</div><input type="range" min="0" max="70" value="20" step="5" id="dpSl" oninput="uD5()"><div class="ctrl-v" id="dpV">20%</div></div>
  <div class="ctrl"><div class="ctrl-l">VAT %</div><input type="range" min="0" max="15" value="7" step="1" id="vatSl" oninput="uD5()"><div class="ctrl-v" id="vatV">7%</div></div>
  <div id="dGrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px"></div>
</div>
<div id="dHint" class="info-box" style="margin-top:10px"></div>`;

function uD5(){
  const base=+el('bpSl')?.value||1200,disc=+el('dpSl')?.value||20,vat=+el('vatSl')?.value||7;
  const bpV=el('bpV');if(bpV)bpV.textContent=fmt(base);
  const dpV=el('dpV');if(dpV)dpV.textContent=disc+'%';
  const vatV=el('vatV');if(vatV)vatV.textContent=vat+'%';
  const da=Math.round(base*disc/100),af=base-da,vatA=Math.round(af*vat/100),total=af+vatA;
  const dg=el('dGrid');
  if(dg)dg.innerHTML=`
    <div style="padding:10px;background:rgba(255,255,255,.04);border-radius:10px;text-align:center;border:1px solid rgba(255,255,255,.07)"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:rgba(255,255,255,.7)">${fmt(base)}</div><div style="font-size:10px;color:rgba(255,255,255,.3);margin-top:2px">ราคาเดิม</div></div>
    <div style="padding:10px;background:rgba(239,68,68,.08);border-radius:10px;text-align:center;border:1px solid rgba(239,68,68,.2)"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:#ef4444">−${fmt(da)}</div><div style="font-size:10px;color:rgba(255,255,255,.3);margin-top:2px">ส่วนลด</div></div>
    <div style="padding:10px;background:rgba(245,158,11,.08);border-radius:10px;text-align:center;border:1px solid rgba(245,158,11,.2)"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:#f59e0b">+${fmt(vatA)}</div><div style="font-size:10px;color:rgba(255,255,255,.3);margin-top:2px">VAT ${vat}%</div></div>
    <div style="padding:10px;background:rgba(239,68,68,.15);border-radius:10px;text-align:center;border:1.5px solid rgba(239,68,68,.4)"><div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:17px;font-weight:600;color:#ef4444">${fmt(total)}</div><div style="font-size:10px;color:rgba(255,255,255,.3);margin-top:2px">จ่ายจริง</div></div>`;
  const h=el('dHint');if(h)h.textContent=`💡 ${fmt(base)} × (1−${disc}/100) = ${fmt(af)} + VAT ${vat}% = ${fmt(total)} บาท`;
}

R.s5_4=()=>`
${SH('📈','กำไรและขาดทุน','3 ตัวอย่าง + เครื่องคำนวณ')}
${PC('pf1','1','กำไร','ซื้อสินค้ามา 300 บาท ขายได้ 390 บาท กำไรกี่เปอร์เซ็นต์?',
  SL(1,'หากำไร','390 − 300 = <strong>90 บาท</strong>')+
  SL(2,'%กำไร','(90 ÷ 300) × 100 = <strong>30%</strong>')+
  SL('✓','คำตอบ','','<span style="color:#22c55e;font-family:Mitr,sans-serif;font-size:22px;font-weight:600">กำไร 30%</span>','hl')
)}
${PC('pf2','2','ขาดทุน','ซื้อมา 400 บาท ขายได้ 320 บาท ขาดทุนกี่เปอร์เซ็นต์?',
  SL(1,'หาขาดทุน','400 − 320 = <strong>80 บาท</strong>')+
  SL(2,'%ขาดทุน','(80 ÷ 400) × 100 = <strong>20%</strong>')+
  SL('✓','คำตอบ','','<span style="color:#ef4444;font-family:Mitr,sans-serif;font-size:22px;font-weight:600">ขาดทุน 20%</span>','hl')
)}
${PC('pf3','3','หาราคาขาย','ซื้อมา 250 บาท ต้องการกำไร 40% ต้องขายราคาเท่าไร?',
  SL(1,'หากำไร','250 × 40/100 = <strong>100 บาท</strong>')+
  SL(2,'ราคาขาย','250 + 100 = <strong>350 บาท</strong>')+
  SL('✓','คำตอบ','','ต้องขาย <strong>350 บาท</strong>','hl')+
  SL('💡','สูตรลัด','250 × 1.40 = 350 ✓')
)}
<div class="mc" style="margin-top:12px">
  <div class="mt">คำนวณกำไร/ขาดทุน</div>
  <div style="display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap;justify-content:center;margin-top:8px">
    <div style="text-align:center"><div style="font-size:11px;color:rgba(255,255,255,.35);margin-bottom:4px">ราคาทุน (฿)</div><input type="number" id="prC" value="500" min="1" style="width:84px;font-size:17px" oninput="uProfit()"></div>
    <div style="text-align:center"><div style="font-size:11px;color:rgba(255,255,255,.35);margin-bottom:4px">ราคาขาย (฿)</div><input type="number" id="prS" value="650" min="1" style="width:84px;font-size:17px" oninput="uProfit()"></div>
    <div id="prRes" style="text-align:center"></div>
  </div>
</div>`;

function uProfit(){
  const c=+el('prC')?.value||1,s=+el('prS')?.value||1;
  const diff=s-c,pct=+(diff/c*100).toFixed(1);
  const r=el('prRes');
  if(r)r.innerHTML=`<div style="padding:11px 18px;background:${diff>=0?'rgba(34,197,94,.1)':'rgba(239,68,68,.1)'};border:1.5px solid ${diff>=0?'rgba(34,197,94,.35)':'rgba(239,68,68,.35)'};border-radius:10px;text-align:center">
    <div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:22px;font-weight:600;color:${diff>=0?'#22c55e':'#ef4444'}">${diff>=0?'+'+fmt(diff):fmt(diff)} ฿</div>
    <div style="font-size:12px;color:${diff>=0?'#4ade80':'#fca5a5'};margin-top:3px">${diff>=0?'กำไร':'ขาดทุน'} ${Math.abs(pct)}%</div>
  </div>`;
}

let st1p,st1d,st2c,st2s;
R.s5_5=()=>`
${SH('📖','โจทย์ชีวิตจริง','พิมพ์คำตอบ แล้วกดตรวจ')}
<div class="story-box">
  <div class="story-tag">โจทย์ที่ 1 — ลดราคา</div>
  <div class="story-q" id="st1t"></div>
  <div class="story-row">
    <input type="number" class="big-in" id="st1a" placeholder="?">
    <span style="font-size:14px;color:rgba(255,255,255,.35)">บาท</span>
    <button class="btn-p" onclick="ckSt(1)">ตรวจ ✓</button>
    <button class="btn-s" onclick="nSt()">โจทย์ใหม่ 🎲</button>
  </div>
  <div class="quiz-fb empty" id="st1r" style="margin-top:8px;font-size:15px"></div>
</div>
<div class="story-box">
  <div class="story-tag" style="color:#a855f7">โจทย์ที่ 2 — กำไร/ขาดทุน</div>
  <div class="story-q" id="st2t"></div>
  <div class="story-row">
    <input type="number" class="big-in" id="st2a" placeholder="?">
    <span style="font-size:14px;color:rgba(255,255,255,.35)">%</span>
    <button class="btn-p" onclick="ckSt(2)">ตรวจ ✓</button>
  </div>
  <div class="quiz-fb empty" id="st2r" style="margin-top:8px;font-size:15px"></div>
</div>
<div id="stH" style="display:none" class="info-box"></div>`;

function nSt(){
  st1p=[500,800,1200,2000,3500][Math.floor(Math.random()*5)];
  st1d=[10,15,20,25,30][Math.floor(Math.random()*5)];
  st2c=[400,600,1000,1500][Math.floor(Math.random()*4)];
  const pp=[-20,-10,10,20,25,50][Math.floor(Math.random()*6)];
  st2s=Math.round(st2c*(1+pp/100));
  const t1=el('st1t');if(t1)t1.innerHTML=`กระเป๋าราคา <strong>${fmt(st1p)}</strong> บาท ลดราคา <strong>${st1d}%</strong> ต้องจ่ายกี่บาท?`;
  const t2=el('st2t');if(t2)t2.innerHTML=`ซื้อมา <strong>${fmt(st2c)}</strong> บาท ขายได้ <strong>${fmt(st2s)}</strong> บาท — ${st2s>st2c?'กำไร':'ขาดทุน'}กี่เปอร์เซ็นต์?`;
  ['st1a','st2a'].forEach(id=>{const e=el(id);if(e)e.value='';});
  ['st1r','st2r'].forEach(id=>{const e=el(id);if(e){e.className='quiz-fb empty';e.textContent='';}});
  const h=el('stH');if(h)h.style.display='none';
}
function ckSt(n){
  if(n===1){
    const c=Math.round(st1p*(1-st1d/100)),u=+el('st1a')?.value,ok=u===c;
    const r=el('st1r');if(r){r.className=`quiz-fb ${ok?'ok':'no'}`;r.innerHTML=ok?`✅ ถูกต้อง = ${fmt(c)} บาท`:`❌ ยังไม่ถูก — ${fmt(st1p)}×${100-st1d}/100=${fmt(c)} บาท`;}
  } else {
    const pct=Math.round((st2s-st2c)/st2c*100),u=+el('st2a')?.value,ok=u===Math.abs(pct),lbl=pct>=0?'กำไร':'ขาดทุน';
    const r=el('st2r');if(r){r.className=`quiz-fb ${ok?'ok':'no'}`;r.innerHTML=ok?`✅ ${lbl} ${Math.abs(pct)}% ถูกต้อง!`:`❌ ยังไม่ถูก — (${fmt(st2s)}−${fmt(st2c)})/${fmt(st2c)}×100=${Math.abs(pct)}%`;}
    const h=el('stH');if(h){h.style.display='block';h.textContent=`💡 โจทย์ 1 = ${fmt(Math.round(st1p*(1-st1d/100)))} บาท · โจทย์ 2 = ${lbl} ${Math.abs(pct)}%`;}
  }
}

const q5b=[
  {q:'25% ของ 400 เท่ากับ?',opts:['10','100','1,000','25'],ans:1,exp:'400×25÷100=100'},
  {q:'สินค้า 800 บาท ลด 25% จ่ายกี่บาท?',opts:['600','200','575','625'],ans:0,exp:'800×75/100=600 บาท'},
  {q:'ซื้อ 500 ขาย 600 บาท — กำไรกี่%?',opts:['10%','20%','16.7%','100%'],ans:1,exp:'(600−500)/500×100=20%'},
  {q:'ภาษี 7% สินค้า 1,000 บาท จ่ายทั้งหมด?',opts:['1,007','1,070','1,700','970'],ans:1,exp:'1,000+70=1,070 บาท'},
  {q:'ของ 240 บาท ลดเหลือ 180 บาท — ลดกี่%?',opts:['25%','20%','33%','60%'],ans:0,exp:'(240−180)/240×100=25%'},
  {q:'ทุน 250 บาท กำไร 40% ต้องขายราคา?',opts:['290','350','490','340'],ans:1,exp:'250×1.40=350 บาท'},
  {q:'25% ของอะไรเท่ากับ 60?',opts:['240','15','150','24'],ans:0,exp:'60÷0.25=240'},
];
R.s5_q=()=>{setTimeout(()=>initQ(q5b),40);return mkQ();};

/* ══════════════════════════════
   ENGINE
══════════════════════════════ */
function cSl(){return T[curT].slides;}
/* ── Zoom System ── */
const ZOOM_STEPS=[70,80,90,100,110,125,140,160,180,200];
let zoomIdx=ZOOM_STEPS.indexOf(100); // default 100%

function applyZoom(){
  const pct=ZOOM_STEPS[zoomIdx];
  const wrap=el('appWrap');
  if(wrap){
    const scale=pct/100;
    // Use CSS zoom for Chrome/Edge/Safari, transform for Firefox
    if(typeof wrap.style.zoom!=='undefined'&&navigator.userAgent.indexOf('Firefox')===-1){
      wrap.style.zoom=scale;
      wrap.style.transform='';
      wrap.style.width='';
      wrap.style.height='';
    } else {
      // Firefox: use transform + adjust container
      wrap.style.zoom='';
      wrap.style.transform=`scale(${scale})`;
      wrap.style.transformOrigin='top left';
      wrap.style.width=(100/scale)+'%';
      wrap.style.height=(100/scale)+'%';
    }
  }
  updateZoomBar();
}
function zoomIn(){if(zoomIdx<ZOOM_STEPS.length-1){zoomIdx++;applyZoom();}}
function zoomOut(){if(zoomIdx>0){zoomIdx--;applyZoom();}}
function zoomReset(){zoomIdx=ZOOM_STEPS.indexOf(100);applyZoom();}

function updateZoomBar(){
  const pct=ZOOM_STEPS[zoomIdx];
  const zb=el('zoomBar');
  if(!zb)return;
  zb.innerHTML=`
    <span class="zoom-bar-label">ขนาดตัวอักษร:</span>
    <button class="zbtn" onclick="zoomOut()" ${zoomIdx===0?'disabled':''} title="เล็กลง (Ctrl+−)">A−</button>
    <span class="zoom-pct">${pct}%</span>
    <button class="zbtn" onclick="zoomIn()" ${zoomIdx===ZOOM_STEPS.length-1?'disabled':''} title="ใหญ่ขึ้น (Ctrl+=)">A+</button>
    <button class="zbtn" onclick="zoomReset()" title="รีเซ็ต (Ctrl+0)" style="font-size:11px;color:rgba(255,255,255,.5)">รีเซ็ต</button>
    <div class="zoom-sep"></div>
    <span style="font-size:11px;color:rgba(255,255,255,.3)">Ctrl+เลื่อนล้อ (คอมพิวเตอร์)</span>`;
}

// Ctrl+scroll zoom
document.addEventListener('wheel',e=>{
  if(!e.ctrlKey)return;
  e.preventDefault();
  if(e.deltaY<0)zoomIn();else zoomOut();
},{passive:false});

// Ctrl+= / Ctrl+- / Ctrl+0
document.addEventListener('keydown',e=>{
  if(!e.ctrlKey&&!e.metaKey)return;
  if(e.key==='='||e.key==='+'){e.preventDefault();zoomIn();}
  else if(e.key==='-'){e.preventDefault();zoomOut();}
  else if(e.key==='0'){e.preventDefault();zoomReset();}
});

function render(){
  const key=cSl()[curS];
  const fn=R[key];
  const html=fn?fn():`<div style="font-family:'Mitr','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:22px;color:rgba(255,255,255,.3);text-align:center;padding:60px">กำลังโหลด...</div>`;
  const color=T[curT].color;
  el('stage').innerHTML=`<div class="slide on ${T[curT].id}" style="--c:${color}">${html}</div>`;
  el('stage').scrollTop=0;

  const inits={
    s1_1:()=>rPB(),
    s1_3:()=>{cs=0;rC();},
    s1_4:()=>upM1(),
    s1_5:()=>upD1(),
    s2_1:()=>uF(),
    s2_4:()=>nSS(),
    s3_1:()=>rDP3(),
    s3_2:()=>uMul(),
    s3_3:()=>uDiv(),
    s4_1:()=>uR(),
    s4_2:()=>uE(),
    s4_3:()=>uPr(),
    s4_4:()=>uSc(),
    s5_1:()=>uC5(),
    s5_2:()=>uFn(),
    s5_3:()=>uD5(),
    s5_4:()=>uProfit(),
    s5_5:()=>nSt(),
  };
  if(inits[key])setTimeout(inits[key],30);
  updateNav();
}
function updateNav(){
  updateZoomBar();
  const sl=cSl().length;
  el('btnP').disabled=curT===0&&curS===0;
  el('btnN').disabled=curT===T.length-1&&curS===sl-1;
  el('pdots').innerHTML=cSl().map((_,i)=>`<div class="pdot ${i===curS?'on':''}"></div>`).join('');
  el('topbar').innerHTML=T.map((t,i)=>`
    <button class="ttab ${i===curT?'on':''}" onclick="goT(${i})" style="--c:${t.color}">
      <div class="ico">${t.icon}</div>${t.label}
    </button>`).join('');
}
function nav(dir){
  const sl=cSl().length;curS+=dir;
  if(curS>=sl){if(curT<T.length-1){curT++;curS=0;}else curS=sl-1;}
  else if(curS<0){if(curT>0){curT--;curS=T[curT].slides.length-1;}else curS=0;}
  render();
}
function goT(t){curT=t;curS=0;render();}
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowDown')nav(1);
  if(e.key==='ArrowLeft'||e.key==='ArrowUp')nav(-1);
});
render();
applyZoom();

// Swipe navigation for mobile
(function(){
  let sx=0,sy=0,st=0;
  document.addEventListener('touchstart',e=>{
    sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();
  },{passive:true});
  document.addEventListener('touchend',e=>{
    if(Date.now()-st>500)return; // too slow
    const dx=e.changedTouches[0].clientX-sx;
    const dy=e.changedTouches[0].clientY-sy;
    if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>50){
      // horizontal swipe on stage area
      const stage=el('stage');
      const onStage=stage&&stage.contains(e.target);
      if(onStage&&stage.scrollLeft===0&&dx<0)nav(1);
      else if(onStage&&stage.scrollLeft===0&&dx>0)nav(-1);
    }
  },{passive:true});
})();
// ── Service Worker Registration ──────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(r => console.log('SW registered:', r.scope))
      .catch(e => console.log('SW failed:', e));
  });
}
