'use strict';
// DPPL Naungi — demonstrasi UC31, UC32 dan penyempurnaan antarmuka.
// Tambahkan setelah app.js. Tidak mengirim email/uang atau menyimpan kata sandi nyata.
(() => {
  const css=document.createElement('style');
  css.textContent=`.auth-separator{text-align:center;font-size:13px;color:var(--muted);margin:13px 0}
.automation-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:13px 0}
.automation-controls .field{margin:0;min-width:170px}.automation-panel summary{cursor:pointer;font-weight:650;color:var(--green);margin-bottom:8px}
.table-tools{display:flex;gap:8px;justify-content:flex-end;margin:0 0 14px;flex-wrap:wrap}
.table-tools input,.table-tools select{border:1px solid var(--line);background:white;border-radius:8px;padding:8px 12px;min-width:140px;max-width:100%;color:var(--ink)}
.export-btn{float:right;margin:0 0 10px 10px}.automation-panel .table-wrap td{white-space:normal;min-width:100px}
@media(max-width:600px){.automation-controls .field{width:100%}.automation-controls .btn{width:100%}.table-tools>*{flex:1}.export-btn{float:none}}`;
  document.head.append(css);
  const DAY = 86400000;
  const iso = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  const dateOf = value => { const [y,m,d] = value.split('-').map(Number); return new Date(y,m-1,d,12); };
  const dayNumber = value => {const [y,m,d]=value.split('-').map(Number);return Date.UTC(y,m-1,d)/DAY;};
  const monthName = d => d.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  const monthIndex = d => d.getFullYear()*12+d.getMonth();
  const demoDay = () => db.automationDate || iso(new Date());
  function runJobs(asOf=demoDay()) {
    db.reminderLog ||= [];
    db.emailOutbox ||= [];
    const today = dateOf(asOf);
    if (!Number.isFinite(today.getTime())) return {created:0,sent:0};
    let created=0,sent=0;
    for (const stay of db.tenants.filter(t=>t.status==='Aktif')) {
      // Penghuni contoh yang sudah ada sebelum simulasi memiliki tanggal masuk dummy.
      const start=dateOf(stay.start||'2026-10-20');
      if(!Number.isFinite(start.getTime()))continue;
      const initial=monthIndex(start)+1, final=monthIndex(today);
      // Sewa pertama dibayar pada langkah pemesanan. Tagihan rutin dimulai bulan berikutnya.
      for(let i=Math.max(initial,final-120);i<=final;i++){
        const y=Math.floor(i/12),m=i%12;
        const last=new Date(y,m+1,0).getDate();
        const due=new Date(y,m,Math.min(start.getDate(),last),12);
        const period=monthName(due);
        if(db.bills.some(b=>b.user===stay.user&&b.kos===stay.kos&&b.period===period)) continue;
        const kos=getKos(stay.kos);if(!kos)continue;
        const amount=roomPrice(kos,stay.room);if(amount<=0)continue;
        const id=Math.max(200,...db.bills.map(b=>b.id))+1;
        db.bills.push({id,user:stay.user,kos:stay.kos,room:stay.room,period,amount,due:iso(due),status:'Belum Dibayar',kind:'Otomatis',detail:'Sewa kamar '+stay.room});
        created++;
      }
    }
    for (const bill of db.bills.filter(b=>b.status==='Belum Dibayar')){
      const stay=db.tenants.find(t=>t.user===bill.user&&t.kos===bill.kos&&t.status==='Aktif');
      if(!stay||!bill.due)continue;
      const days=dayNumber(bill.due)-dayNumber(asOf);
      const type=days===3?'H-3':days===1?'H-1':days<0?'Terlambat':null;
      if(!type||db.reminderLog.some(r=>r.bill===bill.id&&r.type===type))continue;
      const text=type==='Terlambat'
        ? 'Tagihan '+bill.period+' sebesar '+rup(bill.amount)+' telah melewati jatuh tempo '+bill.due+'.'
        : 'Pengingat '+type+': tagihan '+bill.period+' sebesar '+rup(bill.amount)+' jatuh tempo '+bill.due+'.';
      notify(bill.user,text);
      db.reminderLog.push({bill:bill.id,user:bill.user,kos:bill.kos,type,date:asOf,text});
      db.emailOutbox.push({bill:bill.id,user:bill.user,kos:bill.kos,to:db.accounts.find(u=>u.id===bill.user)?.email||'akun@demo.test',subject:'Pengingat tagihan Naungi — '+type,date:asOf,text});
      sent++;
    }
    if(created||sent)save();
    return {created,sent};
  }

  function googlePage(){
    return shell('<main class="wrap"><div class="panel auth">'+logo()+
      '<h2>Masuk dengan Google</h2><p>Pilih akun contoh untuk melanjutkan.</p>'+
      db.accounts.filter(u=>u.verified).map(u=>'<button class="btn outline full space" data-act="account" data-account="'+esc(u.id)+'">'+esc(u.name)+' · '+esc(u.email)+'</button>').join('')+
      '<div class="notice">Simulasi Google OAuth; tidak terhubung dengan Google dan tidak meminta akun asli.</div>'+
      btn('Kembali ke halaman masuk','login','outline full')+'</div></main>');
  }

  function toolsPanel(){
    const owned=ownedKos().map(k=>k.id);
    const bills=db.bills.filter(b=>owned.includes(b.kos));
    const reminders=(db.reminderLog||[]).filter(r=>owned.includes(r.kos));
    const outbox=(db.emailOutbox||[]).filter(r=>owned.includes(r.kos));
    return '<section class="panel automation-panel"><h3>Proses otomatis tagihan (simulasi)</h3>'+
      '<p>Tagihan dibuat setiap bulan sesuai tanggal masuk penghuni. Pengingat dikirim pada H-3, H-1 dan ketika terlambat.</p>'+
      '<div class="automation-controls"><div class="field"><label for="job-date">Tanggal simulasi</label><input id="job-date" type="date" value="'+esc(demoDay())+'"></div>'+
      '<button class="btn" id="run-jobs" type="button">Jalankan simulasi</button><button class="btn outline" id="reset-clock" type="button">Gunakan tanggal hari ini</button></div>'+
      '<div class="metrics"><div class="metric"><p>Tagihan otomatis</p><div class="value">'+bills.filter(b=>b.kind==='Otomatis').length+'</div></div><div class="metric"><p>Pengingat aplikasi</p><div class="value">'+reminders.length+'</div></div><div class="metric"><p>Email simulasi</p><div class="value">'+outbox.length+'</div></div></div>'+
      '<details><summary>Riwayat pengingat dan email dummy</summary>'+table(['Tanggal','Jenis','Penerima','Pesan'],reminders.slice().reverse().map(r=>[esc(r.date),tag(r.type),esc(db.accounts.find(u=>u.id===r.user)?.name||'Penghuni'),esc(r.text)]))+'</details>'+
      '<p class="tiny">Email hanya ditampilkan pada riwayat simulasi. Tidak ada email sungguhan yang dikirim.</p></section>';
  }

  function tableFilter(root,withSearch=true,withStatus=true){
    const tableEl=root.querySelector('table');if(!tableEl)return;
    const rows=Array.from(tableEl.querySelectorAll('tbody tr'));
    const statuses=[...new Set(rows.flatMap(row=>Array.from(row.querySelectorAll('.tag')).map(t=>t.textContent.trim())))];
    const bar=document.createElement('div');bar.className='table-tools';
    if(withSearch){const input=document.createElement('input');input.type='search';input.placeholder='Cari data…';input.setAttribute('aria-label','Cari data');bar.append(input)}
    if(withStatus&&statuses.length){const select=document.createElement('select');select.setAttribute('aria-label','Filter status');select.append(new Option('Semua status',''));statuses.forEach(s=>select.append(new Option(s,s)));bar.append(select)}
    if(!bar.children.length)return;
    const apply=()=>{const query=(bar.querySelector('input')?.value||'').toLowerCase(), status=bar.querySelector('select')?.value||'';rows.forEach(r=>{r.hidden=!r.textContent.toLowerCase().includes(query)||(status&&!Array.from(r.querySelectorAll('.tag')).some(t=>t.textContent.trim()===status))})};
    bar.addEventListener('input',apply);bar.addEventListener('change',apply);root.prepend(bar);
  }

  function downloadReport(tableEl,name){
    const rows=Array.from(tableEl.querySelectorAll('tr'));
    const csv=rows.map(row=>Array.from(row.querySelectorAll('th,td')).map(cell=>{
      let value=cell.textContent.trim(); if(/^[=+@-]/.test(value))value="'"+value;
      return '"'+value.replace(/"/g,'""')+'"';
    }).join(';')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='Naungi_'+name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  function enhance(){
    const path=route();
    if(path==='login'){
      const auth=document.querySelector('.auth');
      if(auth&&!auth.querySelector('[href="#google"]')){
        const form=auth.querySelector('form');if(form)form.insertAdjacentHTML('afterend','<div class="auth-separator">atau</div>'+btn('Masuk dengan Google','google','outline full'));
      }
    }
    if(path.startsWith('register')){
      const f=document.querySelector('#auth');
      if(f&&!f.querySelector('[name="confirmPassword"]')){
        const submit=f.querySelector('button[type="submit"],button');
        if(submit)submit.insertAdjacentHTML('beforebegin',field('Konfirmasi kata sandi contoh','confirmPassword','password','Ulangi kata sandi','required minlength="8"'));
        f.addEventListener('submit',e=>{if(f.password.value!==f.confirmPassword.value){e.preventDefault();e.stopPropagation();toast('Konfirmasi kata sandi belum sama.');}});
      }
    }
    if(path==='admin/bills'){
      const main=document.querySelector('.main'), first=main?.querySelector('.panel');
      if(first&&!main.querySelector('.automation-panel')){
        first.insertAdjacentHTML('beforebegin',toolsPanel());
        main.querySelector('#run-jobs').addEventListener('click',()=>{const day=main.querySelector('#job-date').value;if(!day){toast('Pilih tanggal simulasi.');return}db.automationDate=day;const r=runJobs(day);save();render();toast(r.created+' tagihan dibuat, '+r.sent+' pengingat diproses.');});
        main.querySelector('#reset-clock').addEventListener('click',()=>{delete db.automationDate;save();render();toast('Tanggal kembali ke hari ini. Riwayat tetap disimpan.');});
      }
    }
    if(path==='search'){
      const form=document.querySelector('#filter'), results=document.querySelector('#results');
      if(form&&results){
        const controls=document.createElement('div');controls.className='table-tools';
        controls.innerHTML='<button class="btn outline small" type="button">Reset filter</button><select aria-label="Urutkan hasil"><option value="">Urutan awal</option><option value="asc">Harga termurah</option><option value="desc">Harga tertinggi</option></select>';
        form.insertAdjacentElement('afterend',controls);
        controls.querySelector('button').addEventListener('click',()=>{filters={location:'',price:'',facility:'',availability:''};render()});
        const sort=()=>{const dir=controls.querySelector('select').value;if(!dir)return;const cards=Array.from(results.querySelectorAll('.card'));const price=x=>Number((x.querySelector('.price')?.textContent||'').replace(/[^0-9]/g,''));cards.sort((a,b)=>dir==='asc'?price(a)-price(b):price(b)-price(a)).forEach(x=>results.append(x))};
        controls.querySelector('select').addEventListener('change',sort);form.addEventListener('submit',()=>setTimeout(sort,0));
      }
    }
    if(path.startsWith('booking/')){
      const f=document.querySelector('#booking');
      if(f&&!f.querySelector('[name="phone"]')){
        const note=f.querySelector('textarea')?.closest('.field');
        if(note)note.insertAdjacentHTML('beforebegin',field('Nomor HP contoh','phone','tel','08xxxxxxxx','required'));
        if(account()?.phone)f.querySelector('[name="phone"]').value=account().phone;
      }
    }
    if(path==='tenant/bills'||path==='admin/bills'){
      const main=document.querySelector('.main');
      const tableEl=main?.querySelector('.panel:not(.automation-panel) table');
      if(tableEl){
        const data=scoped().bills;
        const heading=tableEl.querySelector('thead tr');
        if(heading){const th=document.createElement('th');th.textContent='Jenis';heading.append(th)}
        Array.from(tableEl.querySelectorAll('tbody tr')).forEach((row,i)=>{const td=document.createElement('td');td.textContent=data[i]?.kind||'Manual / contoh';row.append(td)});
      }
    }
    if(path==='tenant/bills'){
      const main=document.querySelector('.main'), first=main?.querySelector('.panel'), b=scoped().bills, pending=b.filter(x=>x.status!=='Lunas');
      if(first)first.insertAdjacentHTML('beforebegin','<div class="metrics">'+metric('Rp','Total belum lunas',rup(pending.reduce((sum,x)=>sum+x.amount,0)))+metric('▤','Tagihan aktif',pending.length)+metric('✓','Tagihan lunas',b.filter(x=>x.status==='Lunas').length)+'</div>');
    }
    if(path.startsWith('admin/')||path==='tenant/bills'){
      document.querySelectorAll('.main .panel:not(.automation-panel)').forEach(p=>tableFilter(p,path.startsWith('admin/'),true));
    }
    if(['admin/reports','admin/tenants','admin/complaints'].includes(path)){
      const panel=document.querySelector('.main .panel'), t=panel?.querySelector('table');
      if(t){const b=document.createElement('button');b.type='button';b.className='btn small outline export-btn';b.textContent='Unduh laporan CSV';b.addEventListener('click',()=>downloadReport(t,path.split('/')[1]));panel.prepend(b)}
    }
  }

  document.addEventListener('submit',e=>{
    const f=e.target;if(f.id==='auth'&&f.dataset.mode==='register'&&account()&&f.querySelector('[name="email"]')?.value.trim().toLowerCase()===account().email){account().phone=f.querySelector('[name="phone"]')?.value||'';save();}
    if(f.id==='booking'){const order=myOrders().slice(-1)[0];if(order&&order.room===f.dataset.room&&order.kos===+f.dataset.id){order.phone=f.querySelector('[name="phone"]')?.value||'';save();}}
  });
  // Gunakan render utama yang sudah ada; jalankan pekerjaan saat halaman dibuka.
  const originalRender=render;
  render=function(){
    runJobs();
    if(route()==='google') {document.querySelector('#app').innerHTML=googlePage();window.scrollTo(0,0);return;}
    originalRender();
    enhance();
  };
  render();
  window.setInterval?.(()=>{const result=runJobs();if((result.created||result.sent)&&['admin/bills','tenant/bills','tenant/announcements'].includes(route()))render()},60000);
  // API lokal untuk pengujian prototipe; bukan backend.
  window.naungiDemoJobs=runJobs;
})();
