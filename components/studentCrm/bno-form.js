import { sections } from './bno-data.js';

const titles = [
 'Öğrenci ve görüşme bilgileri', 'Ortak görüşme ve aile beklentileri',
 'Anne ile görüşme', 'Baba ile görüşme', 'Öğrenciyle birebir – Kendini tanıma',
 'Öğrenciyle birebir – Akademik durum', 'Kariyer değerlerim ve yaşam tercihlerim',
 'Yurt dışı eğitim beklentileri', 'Aile iletişimi gözlem formu',
 'Ön değerlendirme ve ortak görüşme özeti', 'Belge kontrol listesi ve keşif görevi',
 'Ek görüşme notları', 'Koç görüşme kılavuzu'
];
const make=(tag,cls,txt)=>{
 const n=document.createElement(tag); if(cls)n.className=cls;
 if(txt!==undefined)n.textContent=txt;return n;
};
const valuesList=sections['7'].find(b=>b.kind==='table').rows.slice(1).flat().map(v=>v.replace(/^☐\s*/,''));
const gradeOptions=Array.from({length:8},(_,i)=>[String(i+5),`${i+5}. sınıf`]);
export const emptyRecord=()=>({schemaVersion:1,fields:{},careerValues:[]});

/**
 * Mount in an already authenticated, staff-only student record.
 * adapter.load(studentId) => Promise<{data: record|null, version: string|null}>
 * adapter.save(studentId, data, expectedVersion) => Promise<{version: string}>
 * Both operations must validate authorization and student ownership server-side.
 * Save must reject stale expectedVersion (including null if record already exists).
 */
export function mountBNOForm(host,{studentId,studentName='',adapter}){
 if(!host || !studentId || !adapter?.load || !adapter?.save) throw Error('Öğrenci kimliği ve güvenli kayıt bağlantısı gerekli.');
 let state=emptyRecord(),version=null,active=0,dirty=false,busy=true,closed=false,lastMessage='Yükleniyor…',loaded=false;
 const root=make('section','bno-form'), nav=make('nav','bno-nav'), body=make('div','bno-content');
 const status=make('p','bno-status',lastMessage);status.setAttribute('role','status');
 const heading=make('h2','bno-heading','BNO – Öğrenci ve Aile İlk Görüşme Dosyası');
 const saveBtn=make('button','bno-primary','Kaydet');saveBtn.type='button';
 const footer=make('div','bno-actions');
 const prev=make('button','bno-secondary','← Önceki');prev.type='button';
 const next=make('button','bno-secondary','Sonraki →');next.type='button';
 const print=make('button','bno-secondary','Ortak özeti yazdır');print.type='button';
 footer.append(prev,next,print,saveBtn);root.append(heading,nav,body,footer,status);host.replaceChildren(root);
 let serial=0;
 function msg(t){lastMessage=t;status.textContent=t;}
 function synced(){ saveBtn.disabled=busy||!dirty||!loaded;prev.disabled=busy||active===0;next.disabled=busy||active===titles.length-1;print.disabled=busy||!loaded; }
 function update(k,v){state.fields[k]=v;dirty=true;msg('Kaydedilmemiş değişiklikler var.');synced();}
 function get(k){return typeof state.fields[k]==='string'?state.fields[k]:'';}
 function field(parent,key,label,type='textarea',options=[]){
  const outer=make('label','bno-field');outer.append(make('span','',label));
  let el;
  if(type==='select'){
   el=make('select');const blank=make('option','','Seçiniz');blank.value='';el.append(blank);
   options.forEach(o=>{const opt=make('option','',Array.isArray(o)?o[1]:o);opt.value=Array.isArray(o)?o[0]:o;el.append(opt)});
  }else if(type==='textarea'){el=make('textarea');el.rows=3;}
  else {el=make('input');el.type=type; }
  el.id=`bno-${++serial}`;if(type==='textarea'||type==='text')el.maxLength=2000;
  el.value=get(key);el.addEventListener('input',()=>update(key,el.value));
  outer.append(el);parent.append(outer);return el;
 }
 function staticTable(parent,rows){
  const wrap=make('div','bno-table-wrap'),t=make('table','bno-table'),h=make('thead'),hr=make('tr'),b=make('tbody');
  rows[0].forEach(c=>{const th=make('th','',c);th.scope='col';hr.append(th)});h.append(hr);
  rows.slice(1).forEach(row=>{const tr=make('tr');row.forEach(c=>tr.append(make('td','',c)));b.append(tr)});t.append(h,b);wrap.append(t);parent.append(wrap);
 }
 const note=(t)=>body.append(make('p','bno-note',t));
 const sub=(t)=>body.append(make('h4','bno-sub',t));
 function values(){
  const grid=make('div','bno-values');body.append(grid);
  valuesList.forEach(v=>{
   const lab=make('label','bno-check'),el=make('input');el.type='checkbox';el.checked=state.careerValues.includes(v);
   el.addEventListener('change',()=>{
    if(el.checked){if(state.careerValues.length>=5){el.checked=false;msg('En fazla beş değer seçilebilir.');return;}state.careerValues.push(v);}
    else {state.careerValues=state.careerValues.filter(x=>x!==v);for(let i=1;i<=3;i++)if(get('value.rank.'+i)===v)delete state.fields['value.rank.'+i];}
    dirty=true;render();msg('Kaydedilmemiş değişiklikler var.');
   });lab.append(el,make('span','',v));grid.append(lab);
  });
  note(`${state.careerValues.length}/5 değer seçildi.`);
 }
 function render(){
  nav.replaceChildren();body.replaceChildren();serial=0;
  titles.forEach((t,i)=>{const b=make('button',i===active?'bno-tab active':'bno-tab',`${i+1}. ${t}`);b.type='button';b.disabled=busy;b.setAttribute('aria-current',i===active?'step':'false');b.onclick=()=>{active=i;render()};nav.append(b)});
  if(!loaded){body.append(make('p','',lastMessage));synced();return;}
  body.append(make('h3','bno-section-title',titles[active]));
  const id=String(active+1),blocks=sections[id];
  if(active===0){
   const grid=make('div','bno-grid');body.append(grid);
   const name=field(grid,'info.name','Öğrenci adı / kodu','text');name.value=studentName;name.disabled=true;
   field(grid,'info.date','Görüşme tarihi','date');
   field(grid,'info.school','Okul','text');field(grid,'info.grade','Sınıf','select',gradeOptions);
   field(grid,'info.coach','Koç','text');field(grid,'info.participants','Katılımcılar','text');
   sub('Sekiz görüşmelik BNO çalışma planı');
   blocks.forEach((b,i)=>{if(b.kind==='table'){
     staticTable(body,b.rows);
     sub('Görüşme takibi');
     b.rows.slice(1).forEach((r,j)=>{const wrap=make('div','bno-session');wrap.append(make('strong','',r[0]+'. '+r[1]));field(wrap,'session.'+j+'.status','Durum','select',['Planlandı','Devam ediyor','Tamamlandı']);field(wrap,'session.'+j+'.note','Görüşme notu');body.append(wrap)});
    }else note(b.text);});
   note('Kurum içi kullanım: gerekli kişisel bilgileri kaydedin. Çalışma, klinik veya psikometrik tanı niteliği taşımaz.');
  }else if(active===11){
   field(body,'extra.date','Tarih','date');field(body,'extra.topic','Görüşme / konu','text');field(body,'extra.note','Ek görüşme notları');
  }else{
   for(let i=0;i<blocks.length;i++){
    const b=blocks[i],k=id+'.'+i;
    if(b.kind==='table'){
     if(active===12){staticTable(body,b.rows);continue;}
     if(active===6){
      if(b.rows[0][0]==='Değer'){values();continue;}
      if(b.rows[0][0]==='Öncelik'){
       for(let j=1;j<=3;j++){
        const sel=field(body,'value.rank.'+j,j+'. öncelikli değer','select',state.careerValues);
        sel.addEventListener('change',()=>{if(sel.value&&[1,2,3].some(n=>n!==j&&get('value.rank.'+n)===sel.value)){update('value.rank.'+j,'');sel.value='';msg('Her öncelik farklı bir değer olmalı.')}});
        field(body,'value.reason.'+j,'Benim için neden önemli?');
       }continue;
      }
      b.rows.slice(1).forEach((r,j)=>field(body,k+'.'+j,r[0].replace('☐ ','')+' / '+r[1].replace('☐ ',''),'select',[r[0].replace('☐ ',''),r[1].replace('☐ ',''),'İkisi de','Kararsızım']));continue;
     }
     if(active===8||active===10){
      b.rows.slice(1).forEach((r,j)=>field(body,k+'.'+j,r[0],'select',b.rows[0].slice(1)));continue;
     }
     if(active===9){
      for(let j=1;j<=3;j++){const g=make('div','bno-grid');body.append(make('h5','bno-sub',j+'. hedef'),g);field(g,k+'.'+j+'.goal','Hedef','text');field(g,k+'.'+j+'.step','İlk küçük adım','text');field(g,k+'.'+j+'.date','Takip tarihi','date');}continue;
     }
     b.rows.slice(1).forEach((r,j)=>field(body,k+'.'+j,r[0]));continue;
    }
    if(b.kind==='Caption'||b.kind==='List Bullet'){note(b.text);continue;}
    if(b.kind==='Heading 2'){
     sub(b.text);
     if(['Ek notlar','Öğrencinin kendi ifadelerinden öne çıkanlar','Somut örnek / gözlenen durum','Öğrencinin ve ailenin farklılaşan beklentileri','Belge ve görev takip notları','Bugünün ortak amacı'].includes(b.text))field(body,k,'Not');
     continue;
    }
    if(active===12||active===6||active===8||active===10){note(b.text);continue;}
    field(body,k,b.text);
   }
  }
  synced();
 }
 prev.onclick=()=>{active--;render();}; next.onclick=()=>{active++;render();};
 saveBtn.onclick=async()=>{
  if(!loaded||busy||!dirty)return;busy=true;root.querySelectorAll('input,select,textarea,button').forEach(e=>e.disabled=true);msg('Kaydediliyor…');
   try{
    const saved=await adapter.save(studentId,JSON.parse(JSON.stringify(state)),version);
    if(!saved||typeof saved.version!=='string'||!saved.version)throw Error('Kayıt sürümü alınamadı.');
    version=saved.version;dirty=false;if(!closed)msg('Bilgiler kaydedildi.');
   }catch(error){if(!closed)msg(error?.code==='PT409'?'Sürüm çakışması: kayıt başka bir yerde değişmiş. Bu sayfadan ayrılmadan notlarınızı kopyalayın, sonra yeniden açın.':'Kaydedilemedi. Bağlantıyı veya yetkiyi kontrol edin. Notlarınız ekranda duruyor.');}
  finally{busy=false;if(!closed)render();}
 };
 print.onclick=()=>{
  // Only fields from explicitly shareable summary section; no private notes or parent responses.
  const summary=sections['10'].map((b,i)=>b.kind==='Normal' ? [b.text,get('10.'+i)||'—'] : null).filter(Boolean);
  const review=summary.map(([label,value])=>`${label}\n${value}`).join('\n\n');
  if(!window.confirm('Yalnızca 10. bölümdeki ortak özet yazdırılacak. Aile onayı olmayan birebir koç notlarını bu bölüme girmeyin.\n\nBaskı öncesi gözden geçirme:\n\n'+review+'\n\nYazdırma penceresi açılsın mı?'))return;
  const win=window.open('','_blank');if(!win){msg('Yazdırmak için açılır pencereye izin verin.');return;}
  win.opener=null;const doc=win.document;doc.title='BNO – Ortak görüşme özeti';
  const add=(tag,t)=>{const n=doc.createElement(tag);n.textContent=t;doc.body.append(n)};
  add('h1','Eğitsel İşler Akademisi – BNO');add('h2','Ortak görüşme özeti');
  sections['10'].forEach((b,i)=>{if(b.kind==='Normal'){add('h3',b.text);add('p',get('10.'+i)||'—')}});
  add('p','Ön değerlendirme niteliğindedir; kesin meslek, tanı veya kabul kararı değildir.');
  const st=doc.createElement('style');st.textContent='body{font:14pt system-ui;margin:24mm;color:#25212a}h1,h2,h3{color:#59266f}h3{font-size:14pt}p{white-space:pre-wrap}';doc.head.append(st);win.print();
 };
 function guard(e){if(dirty){e.preventDefault();e.returnValue='';}}
 window.addEventListener('beforeunload',guard);
 (async()=>{
  try{
   const result=await adapter.load(studentId);if(closed)return;
   if(!result||!Object.hasOwn(result,'data')||!Object.hasOwn(result,'version'))throw Error('Geçersiz kayıt cevabı.');
   if(result.data!==null){
    if(result.data.schemaVersion!==1||!result.data.fields||typeof result.version!=='string')throw Error('Kayıt biçimi desteklenmiyor.');
    state={schemaVersion:1,fields:{...result.data.fields},careerValues:Array.isArray(result.data.careerValues)?result.data.careerValues.filter(v=>valuesList.includes(v)).slice(0,5):[]};version=result.version;
   }else{version=null;}
   loaded=true;msg('Öğrenci dosyası hazır.');
  }catch(error){if(!closed)msg(error?.code==='PGRST202'
    ? 'İlk görüşme veritabanı kurulmamış. Yetkili kişi Supabase SQL Editor’da supabase/create_crm_initial_interviews.sql migration dosyasını çalıştırmalı.'
    : 'Öğrenci kaydı yüklenemedi. Yetkiyi ve bağlantıyı kontrol edip sayfayı yeniden açın.');}
  finally{busy=false;if(!closed)render();}
 })();
 render();
 return {hasUnsavedChanges:()=>dirty,unmount:()=>{closed=true;window.removeEventListener('beforeunload',guard);root.remove();}};
}
