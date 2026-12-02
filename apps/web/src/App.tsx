import { useMemo, useState } from 'react';
import PublicSite from './PublicSite';

type Lang = 'en' | 'bn';
type Applicant = { id: string; name: string; service: string; stage: string; updated: string };
const services = ['Flight booking','Hotel reservation','Tour package','Tourist visa','Work permit consultation','Umrah travel'];
const stages = ['New enquiry','Document review','In progress','Awaiting client','Completed'];
const copy = {
 en: {
  overview:'Overview', applicants:'Applicants', services:'Services', studio:'Content studio', privacy:'Privacy & data',
  workspace:'TRAVEL OPERATIONS / WORKSPACE', greeting:'Good journeys begin with clarity.', intro:'A calmer way to manage enquiries, travel services and client follow-ups — all in one workspace.',
  newCase:'New applicant', viewCases:'View applicants', total:'TOTAL APPLICANTS', active:'ACTIVE CASES', done:'COMPLETED', local:'Stored on this device',
  recent:'Recent applicants', all:'View all', register:'Applicant register', export:'Export data', name:'Applicant name', choose:'Choose a service', add:'Add applicant', ref:'REFERENCE', person:'APPLICANT', service:'SERVICE', stage:'STAGE', updated:'UPDATED', empty:'No applicants yet. Add your first record to begin.',
  catalogue:'Service catalogue', catalogueIntro:'A clear starting point for every travel requirement.', start:'Create case', contentTitle:'Communication studio', contentIntro:'Prepare clear, responsible marketing drafts. Review facts before publishing.', format:'Content format', topic:'Campaign topic', generate:'Create draft', draft:'Your editable draft appears here…', copy:'Copy text', copied:'Copied to clipboard', privacyTitle:'Your data stays under your control.', privacyIntro:'Applicant records are currently stored in this browser only. They are not synchronized to a server.', backup:'Export your records', backupText:'Download a JSON backup of this browser’s records.', clear:'Delete local records', clearText:'Permanently clear records stored on this device.', clearButton:'Clear records', warning:'Avoid storing passport numbers, payment credentials, passwords or other highly sensitive information here.',
  nav:'Workspace', localMode:'LOCAL MODE', language:'বাংলা', footer:'A more transparent way to move forward.', saved:'Applicant saved on this device.', required:'Enter an applicant name first.', confirm:'Delete all applicant records from this device?', cleared:'Local records cleared.', safe:'No public contact details are displayed in this workspace.',
  social:'Social caption', explainer:'Service explainer', headline:'Campaign headline', draftBody:'Plan your journey with clear information, realistic expectations and a process you can understand. Fly Sunnah helps you explore travel services with transparency at every step.\n\nEligibility and outcomes depend on official requirements and individual circumstances.',
  search:'Search applicants…', noResults:'No matching applicants.', menu:'Menu', overviewHint:'Your operations at a glance', caseHint:'Track enquiries and next steps', serviceHint:'Explore available travel services', studioHint:'Create thoughtful, factual content'
 },
 bn: {
  overview:'সারসংক্ষেপ', applicants:'আবেদনকারী', services:'সেবাসমূহ', studio:'কনটেন্ট স্টুডিও', privacy:'গোপনীয়তা ও ডেটা',
  workspace:'ট্রাভেল অপারেশনস / ওয়ার্কস্পেস', greeting:'স্বচ্ছতা থেকেই ভালো যাত্রার শুরু।', intro:'অনুসন্ধান, ভ্রমণসেবা ও গ্রাহকের ফলোআপ পরিচালনার সহজ ও গোছানো কর্মক্ষেত্র।',
  newCase:'নতুন আবেদনকারী', viewCases:'আবেদনকারীদের দেখুন', total:'মোট আবেদনকারী', active:'চলমান কেস', done:'সম্পন্ন', local:'এই ডিভাইসে সংরক্ষিত',
  recent:'সাম্প্রতিক আবেদনকারী', all:'সব দেখুন', register:'আবেদনকারী তালিকা', export:'ডেটা এক্সপোর্ট', name:'আবেদনকারীর নাম', choose:'সেবা নির্বাচন করুন', add:'আবেদনকারী যোগ করুন', ref:'রেফারেন্স', person:'আবেদনকারী', service:'সেবা', stage:'অবস্থা', updated:'আপডেট', empty:'এখনো কোনো আবেদনকারী নেই। শুরু করতে প্রথম রেকর্ড যোগ করুন।',
  catalogue:'সেবার তালিকা', catalogueIntro:'প্রতিটি ভ্রমণ প্রয়োজনের জন্য পরিষ্কার সূচনা।', start:'কেস তৈরি করুন', contentTitle:'যোগাযোগ ও কনটেন্ট স্টুডিও', contentIntro:'দায়িত্বশীল ও স্পষ্ট প্রচারণার খসড়া তৈরি করুন। প্রকাশের আগে তথ্য যাচাই করুন।', format:'কনটেন্টের ধরন', topic:'প্রচারণার বিষয়', generate:'খসড়া তৈরি', draft:'আপনার সম্পাদনাযোগ্য খসড়া এখানে আসবে…', copy:'কপি করুন', copied:'ক্লিপবোর্ডে কপি হয়েছে', privacyTitle:'আপনার ডেটার নিয়ন্ত্রণ আপনার হাতেই।', privacyIntro:'আবেদনকারীর রেকর্ড বর্তমানে শুধু এই ব্রাউজারেই সংরক্ষিত থাকে। সার্ভারে সিঙ্ক হয় না।', backup:'রেকর্ড এক্সপোর্ট', backupText:'এই ব্রাউজারের রেকর্ড JSON ফাইলে ডাউনলোড করুন।', clear:'লোকাল রেকর্ড মুছুন', clearText:'এই ডিভাইসে সংরক্ষিত রেকর্ড স্থায়ীভাবে মুছে ফেলুন।', clearButton:'রেকর্ড মুছুন', warning:'এখানে পাসপোর্ট নম্বর, পেমেন্ট তথ্য, পাসওয়ার্ড বা অতিসংবেদনশীল তথ্য রাখবেন না।',
  nav:'ওয়ার্কস্পেস', localMode:'লোকাল মোড', language:'English', footer:'আরও স্বচ্ছভাবে এগিয়ে যাওয়ার পথ।', saved:'আবেদনকারী এই ডিভাইসে সংরক্ষিত হয়েছে।', required:'প্রথমে আবেদনকারীর নাম লিখুন।', confirm:'এই ডিভাইস থেকে সব আবেদনকারীর রেকর্ড মুছবেন?', cleared:'লোকাল রেকর্ড মুছে ফেলা হয়েছে।', safe:'এই ওয়ার্কস্পেসে কোনো পাবলিক যোগাযোগের তথ্য দেখানো হয় না।',
  social:'সোশ্যাল ক্যাপশন', explainer:'সেবা ব্যাখ্যা', headline:'প্রচারণার শিরোনাম', draftBody:'পরিষ্কার তথ্য, বাস্তবসম্মত প্রত্যাশা এবং সহজে বোঝা যায় এমন প্রক্রিয়ায় আপনার ভ্রমণের পরিকল্পনা করুন। Fly Sunnah প্রতিটি ধাপে স্বচ্ছতার সঙ্গে ভ্রমণসেবা বুঝতে সহায়তা করে।\n\nযোগ্যতা ও ফলাফল সরকারি নিয়ম এবং ব্যক্তিগত পরিস্থিতির ওপর নির্ভরশীল।',
  search:'আবেদনকারী খুঁজুন…', noResults:'মিল পাওয়া যায়নি।', menu:'মেনু', overviewHint:'এক নজরে আপনার কার্যক্রম', caseHint:'অনুসন্ধান ও পরবর্তী ধাপ ট্র্যাক করুন', serviceHint:'ভ্রমণসেবা দেখুন', studioHint:'তথ্যভিত্তিক কনটেন্ট তৈরি করুন'
 }
};
const serviceBn = ['ফ্লাইট বুকিং','হোটেল রিজার্ভেশন','ট্যুর প্যাকেজ','ট্যুরিস্ট ভিসা','ওয়ার্ক পারমিট পরামর্শ','উমরাহ ভ্রমণ'];
const stageBn: Record<string,string> = {'New enquiry':'নতুন অনুসন্ধান','Document review':'ডকুমেন্ট যাচাই','In progress':'চলমান','Awaiting client':'গ্রাহকের অপেক্ষায়','Completed':'সম্পন্ন'};
const navItems = [{id:'Visa Tools',icon:'◎'},{id:'Overview',icon:'⌂'},{id:'Applicants',icon:'▤'},{id:'Services',icon:'◇'},{id:'Marketing',icon:'✳'},{id:'Privacy',icon:'◈'}] as const;
export function NexusApp() {
 const [tab,setTab]=useState('Visa Tools'); const [lang,setLang]=useState<Lang>('en'); const [mobileOpen,setMobileOpen]=useState(false);
 const [items,setItems]=useState<Applicant[]>(()=>{try{return JSON.parse(localStorage.getItem('fs-applicants')||'[]')}catch{return []}});
 const [name,setName]=useState(''); const [service,setService]=useState(services[0]); const [notice,setNotice]=useState('');
 const [query,setQuery]=useState('');
 const t=copy[lang];
 const save=(next:Applicant[])=>{setItems(next);localStorage.setItem('fs-applicants',JSON.stringify(next));};
 const add=()=>{if(!name.trim()){setNotice(t.required);return;}save([{id:'FS-'+Date.now().toString().slice(-7),name:name.trim(),service,stage:'New enquiry',updated:new Date().toLocaleDateString(lang==='bn'?'bn-BD':'en-US')},...items]);setName('');setNotice(t.saved);};
 const exportData=()=>{const blob=new Blob([JSON.stringify(items,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='fly-sunnah-applicants.json';a.click();URL.revokeObjectURL(url);};
 const stats=useMemo(()=>({total:items.length,active:items.filter(x=>x.stage!=='Completed').length,done:items.filter(x=>x.stage==='Completed').length}),[items]);
 const filtered=useMemo(()=>items.filter(x=>(x.name+' '+x.id+' '+x.service+' '+x.stage).toLowerCase().includes(query.toLowerCase())),[items,query]);
 const changeTab=(id:string)=>{setTab(id);setMobileOpen(false);setNotice('');};
 const updateStage=(id:string,stage:string)=>save(items.map(x=>x.id===id?{...x,stage,updated:new Date().toLocaleDateString(lang==='bn'?'bn-BD':'en-US')}:x));
 return <div className="app-shell">
  <aside className={`sidebar ${mobileOpen?'sidebar-open':''}`}>
   <div className="brand"><img className="fs-brand-logo" src="https://i.ibb.co.com/rRfv4PPd/fslogo.png" alt="Fly Sunnah" /><div className="brand-copy"><b>FLY SUNNAH</b><small>NEXUS / WORKSPACE</small></div><button className="mobile-close" onClick={()=>setMobileOpen(false)} aria-label="Close menu">×</button></div>
   <div className="side-label">{t.nav}</div><nav className="side-nav">{navItems.map(n=><button key={n.id} onClick={()=>changeTab(n.id)} className={tab===n.id?'selected':''}><span className="nav-icon">{n.icon}</span><span>{n.id === 'Marketing' ? t.studio : n.id === 'Visa Tools' ? (lang==='bn'?'ভিসা টুলস':'Visa Tools') : t[n.id.toLowerCase() as keyof typeof t] as string}</span>{tab===n.id&&<i/>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="secure-mark">✧</div><b>{t.localMode}</b><p>{t.safe}</p><div className="sidebar-version">NEXUS · 1.2</div></div>
  </aside>
  {mobileOpen&&<button className="scrim" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}
  <main className="main-area">
   <header className="topbar"><div className="topbar-left"><button className="menu-toggle" onClick={()=>setMobileOpen(true)} aria-label={t.menu}>☰</button><div><div className="breadcrumb">FLY SUNNAH <span>/</span> VISA OPERATIONS</div><div className="page-heading">{tab === 'Marketing' ? t.studio : tab === 'Visa Tools' ? (lang==='bn'?'ভিসা টুলস':'Visa Tools') : t[tab.toLowerCase() as keyof typeof t] as string}</div></div></div><div className="top-actions"><span className="status-pill"><i/> {t.localMode}</span><button className="language-toggle" onClick={()=>setLang(lang==='en'?'bn':'en')}><span>文</span>{t.language}</button><img className="avatar avatar-logo" src="https://i.ibb.co.com/PGfVbJhf/logo-circle-flysunnah.png" alt="Fly Sunnah" /></div></header>
   <div className="content">
    {tab==='Overview'&&<><section className="welcome-card"><div className="welcome-copy"><div className="eyebrow"><span/> {t.workspace}</div><h1>{t.greeting}</h1><p>{t.intro}</p><button className="button-primary" onClick={()=>changeTab('Applicants')}>{t.newCase}<span>↗</span></button></div><div className="welcome-art" aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-globe">F<span>.</span></div><div className="art-orbit-dot dot-one"/><div className="art-orbit-dot dot-two"/><div className="art-caption">ONE JOURNEY<br/>AT A TIME</div></div><div className="welcome-index">01 — 05</div></section>
     <div className="section-intro"><div><div className="eyebrow">OVERVIEW / 01</div><h2>{t.overviewHint}</h2></div><span className="section-note">{new Date().toLocaleDateString(lang==='bn'?'bn-BD':'en-US',{weekday:'long',month:'long',day:'numeric'})}</span></div>
     <section className="metric-grid"><Metric label={t.total} value={stats.total} icon="▤" note={t.local}/><Metric label={t.active} value={stats.active} icon="◷" note={lang==='bn'?'এখনো চলমান':'Currently in progress'}/><Metric label={t.done} value={stats.done} icon="✓" note={lang==='bn'?'সম্পন্ন কেস':'Closed cases'}/></section>
     <section className="surface recent-surface"><div className="surface-heading"><div><div className="eyebrow">CASE ACTIVITY / 02</div><h3>{t.recent}</h3></div><button className="text-action" onClick={()=>changeTab('Applicants')}>{t.all} <span>→</span></button></div><ApplicantTable items={items.slice(0,5)} lang={lang} t={t} onStage={updateStage}/></section></>}
    {tab==='Applicants'&&<section className="surface page-surface"><div className="surface-heading"><div><div className="eyebrow">CLIENT RELATIONSHIP / 02</div><h3>{t.register}</h3><p>{t.caseHint}</p></div><button className="button-secondary" onClick={exportData}>↓ {t.export}</button></div><div className="entry-panel"><div className="field"><label>{t.name}</label><input value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&add()} placeholder={t.name}/></div><div className="field"><label>{t.choose}</label><select value={service} onChange={e=>setService(e.target.value)}>{services.map((s,i)=><option key={s} value={s}>{lang==='bn'?serviceBn[i]:s}</option>)}</select></div><button className="button-primary add-button" onClick={add}>＋ {t.add}</button></div>{notice&&<div className="inline-notice">{notice}</div>}<div className="search-row"><div className="search-box"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div><span className="result-count">{filtered.length} {lang==='bn'?'টি রেকর্ড':'records'}</span></div><ApplicantTable items={filtered} lang={lang} t={t} onStage={updateStage}/></section>}
    {tab==='Visa Tools'&&<VisaDesk lang={lang}/>}
    {tab==='Services'&&<><div className="section-intro page-intro"><div><div className="eyebrow">TRAVEL SOLUTIONS / 03</div><h2>{t.catalogue}</h2><p>{t.catalogueIntro}</p></div></div><section className="service-grid">{services.map((s,i)=><article className="service-card" key={s}><div className="service-top"><span className="service-number">0{i+1}</span><span className="service-symbol">{['✈','⌂','✧','◎','↗','☾'][i]}</span></div><h3>{lang==='bn'?serviceBn[i]:s}</h3><p>{lang==='bn'?'প্রয়োজনীয় তথ্য, পরিষ্কার ধাপ এবং গ্রাহক যোগাযোগসহ সুশৃঙ্খল সেবা প্রক্রিয়া।':'A structured service workflow with clear requirements, transparent steps and client communication.'}</p><button className="text-action" onClick={()=>{setService(s);changeTab('Applicants')}}>{t.start} <span>→</span></button></article>)}</section></>}
    {tab==='Marketing'&&<Marketing lang={lang} t={t}/>}
    {tab==='Privacy'&&<section className="surface page-surface privacy-surface"><div className="eyebrow">DATA CONTROL / 05</div><h2>{t.privacyTitle}</h2><p className="privacy-intro">{t.privacyIntro}</p><div className="privacy-item"><div className="privacy-icon">↓</div><div><b>{t.backup}</b><p>{t.backupText}</p></div><button className="button-secondary" onClick={exportData}>{t.export}</button></div><div className="privacy-item"><div className="privacy-icon danger-icon">×</div><div><b>{t.clear}</b><p>{t.clearText}</p></div><button className="button-danger" onClick={()=>{if(confirm(t.confirm)){save([]);setNotice(t.cleared)}}}>{t.clearButton}</button></div>{notice&&<div className="inline-notice">{notice}</div>}<div className="privacy-warning"><span>!</span><p>{t.warning}</p></div></section>}
    <footer className="footer"><div><span className="footer-mark">F.</span> FLY SUNNAH <span className="footer-divider">/</span> NEXUS</div><p>{t.footer} <span>· @flysunnah</span></p></footer>
   </div>
  </main>
 </div>;
}

type VisaCase = { id:string; destination:string; category:string; nationality:string; purpose:string; travelDate:string; stage:string; checked:string[]; created:string };
const visaCountries = ['Australia','Canada','China','France','Germany','India','Indonesia','Italy','Japan','Malaysia','Maldives','Nepal','New Zealand','Saudi Arabia','Singapore','South Korea','Spain','Sri Lanka','Thailand','Turkey','United Arab Emirates','United Kingdom','United States','Vietnam'];
const visaDocs = ['Valid passport and previous passports','Completed official application form','Recent photograph meeting official specifications','Travel itinerary or proposed dates','Accommodation details or invitation','Proof of funds and source of funds','Employment, business or study evidence','Evidence of ties to country of residence','Travel medical insurance (if required)','Purpose-specific supporting documents','Fee payment evidence from official channel','Biometrics or appointment confirmation (if required)'];
const visaStages = ['Assessment','Documents pending','Ready to submit','Submitted','Biometrics / interview','Decision received','Closed'];

type OfficialSource = {country:string;name:string;kind:string;url:string;note:string;verified:string};
const officialSources:OfficialSource[]=[
 {country:'India (applications in Bangladesh)',name:'Indian Visa Application Centre / Indian Mission portal',kind:'Government visa application portal',url:'https://indianvisa-bangladesh.nic.in/',note:'Official portal for Indian visa applications submitted in Bangladesh; use its own current instructions and status enquiry.',verified:'2026-12-03'},
 {country:'India (e-Visa)',name:'Bureau of Immigration — India e-Visa',kind:'Government e-Visa portal',url:'https://indianvisaonline.gov.in/evisa/',note:'Official Indian e-Visa service. Eligibility and categories are limited; do not assume every nationality or visa type is supported.',verified:'2026-12-03'},
 {country:'Malaysia',name:'Malaysia Immigration Department — MyVISA',kind:'Government e-Visa portal',url:'https://malaysiavisa.imi.gov.my/evisa/',note:'Official Immigration Department portal. Confirm current nationality, purpose and visa-with-reference rules before applying.',verified:'2026-12-03'},
 {country:'Malaysia',name:'Malaysia Immigration Department — visa requirements by country',kind:'Government requirements page',url:'https://www.imi.gov.my/index.php/en/main-services/visa/visa-requirement-by-country/',note:'Official country visa-requirement listing; check the latest notice because exemptions and conditions can change.',verified:'2026-12-03'},
 {country:'Schengen Area',name:'European Commission — applying for a Schengen visa',kind:'Official EU guidance',url:'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en',note:'Official short-stay Schengen guidance. Long-stay visas follow national procedures; contact the competent consulate.',verified:'2026-12-03'},
 {country:'Global travel',name:'IATA Travel Centre',kind:'Industry travel-document reference',url:'https://www.iata.org/en/travel-centre/',note:'Passenger passport, visa and health requirement reference. It is not a government visa-application portal; check airline and government rules.',verified:'2026-12-03'},
 {country:'Global standards',name:'ICAO Doc 9303 — Machine Readable Travel Documents',kind:'International technical standard',url:'https://www.icao.int/publications/doc-series/doc-9303',note:'Primary technical reference for passport/MRZ formats. MRZ check digits validate data consistency, not passport authenticity.',verified:'2026-12-03'}
];
function mrzValue(ch:string){if(ch==='<')return 0;if(ch>='0'&&ch<='9')return ch.charCodeAt(0)-48;if(ch>='A'&&ch<='Z')return ch.charCodeAt(0)-55;return -1;}
function mrzCheck(value:string,check:string){const weights=[7,3,1];let total=0;for(let i=0;i<value.length;i++){const n=mrzValue(value[i]);if(n<0)return false;total+=n*weights[i%3];}return check===String(total%10);}
function inspectTd3Mrz(raw:string){
 const lines=raw.toUpperCase().replace(/\r/g,'').split('\n').map(x=>x.replace(/\s/g,''));
 if(lines.length!==2||lines[0].length!==44||lines[1].length!==44||!/^[A-Z0-9<]+$/.test(lines.join('')))return {valid:false,reason:'Enter exactly two TD3 passport MRZ lines, 44 characters each. Use < for filler characters.',checks:[] as {label:string;ok:boolean}[]};
 const [a,b]=lines;
 const checks=[
  {label:'Passport number check digit',ok:mrzCheck(b.slice(0,9),b[9])},
  {label:'Date of birth check digit',ok:mrzCheck(b.slice(13,19),b[19])},
  {label:'Expiry date check digit',ok:mrzCheck(b.slice(21,27),b[27])},
  {label:'Composite check digit',ok:mrzCheck(b.slice(0,10)+b.slice(13,20)+b.slice(21,43),b[43])}
 ];
 return {valid:checks.every(x=>x.ok),reason:'MRZ format and check digits only. This does not authenticate the passport, verify chip security, confirm immigration status or prove the document is genuine.',checks,documentType:a.slice(0,2),issuingState:a.slice(2,5),nationality:b.slice(10,13),birthDateYYMMDD:b.slice(13,19),expiryDateYYMMDD:b.slice(21,27),passportNumber:b.slice(0,9).replace(/</g,'')};
}

const workVisaChecks = ['Verify employer identity and business registration independently','Verify recruitment agency licence with the relevant authority','Review signed job contract, salary, duties and working hours','Verify work permit through the issuing government authority','Confirm who pays each fee and obtain official receipts','Never pay for a guaranteed visa, permit or job offer'];
function VisaDesk({lang}:{lang:Lang}) {
 const bn=lang==='bn';
 const [destination,setDestination]=useState('Malaysia');
 const [category,setCategory]=useState('Tourist / visitor');
 const [nationality,setNationality]=useState('Bangladesh');
 const [purpose,setPurpose]=useState('');
 const [travelDate,setTravelDate]=useState('');
 const [stage,setStage]=useState('Assessment');
 const [cases,setCases]=useState<VisaCase[]>(()=>{try{return JSON.parse(localStorage.getItem('fs-visa-cases')||'[]')}catch{return []}});
 const [checked,setChecked]=useState<string[]>([]);
 const [stayFrom,setStayFrom]=useState('');
 const [stayTo,setStayTo]=useState('');
 const [processingDays,setProcessingDays]=useState('');
 const [submissionDate,setSubmissionDate]=useState('');
 const [passportExpiry,setPassportExpiry]=useState('');
 const [tripStart,setTripStart]=useState('');
 const [notice,setNotice]=useState('');
 const [mrzText,setMrzText]=useState('');
 const [visaFee,setVisaFee]=useState('');
 const [feeCurrency,setFeeCurrency]=useState('USD');
 const [serviceFee,setServiceFee]=useState('');
 const [feeRate,setFeeRate]=useState('1');
 const [photoInfo,setPhotoInfo]=useState<{width:number;height:number;ratio:string;size:number}|null>(null);
 const inspectPhoto=(file?:File)=>{if(!file){setPhotoInfo(null);return;}const image=new Image();const url=URL.createObjectURL(file);image.onload=()=>{setPhotoInfo({width:image.naturalWidth,height:image.naturalHeight,ratio:(image.naturalWidth/image.naturalHeight).toFixed(3),size:file.size});URL.revokeObjectURL(url);};image.onerror=()=>{setPhotoInfo(null);URL.revokeObjectURL(url);};image.src=url;};

 const mrzResult=mrzText.trim()?inspectTd3Mrz(mrzText):null;
 const labels={title:bn?'ভিসা অপারেশনস ডেস্ক':'Visa Operations Desk',intro:bn?'প্রি-স্ক্রিনিং, ডকুমেন্ট প্রস্তুতি, কেস ট্র্যাকিং ও ভ্রমণ-পূর্ব যাচাই এক জায়গায়।':'Pre-screening, document preparation, case tracking and pre-travel checks in one workspace.',newcase:bn?'নতুন ভিসা কেস':'New visa case',destination:bn?'গন্তব্য দেশ':'Destination country',category:bn?'ভিসার ধরন':'Visa category',nationality:bn?'পাসপোর্টের দেশ':'Passport nationality',purpose:bn?'ভ্রমণের উদ্দেশ্য':'Purpose of travel',date:bn?'সম্ভাব্য ভ্রমণের তারিখ':'Planned travel date',save:bn?'কেস সংরক্ষণ':'Save case',checklist:bn?'ডকুমেন্ট চেকলিস্ট':'Document checklist',tracker:bn?'কেস ট্র্যাকার':'Case tracker',tools:bn?'প্রস্তুতি টুলস':'Readiness tools',expiry:bn?'পাসপোর্টের মেয়াদ শেষ':'Passport expiry date',start:bn?'ভ্রমণ শুরুর তারিখ':'Trip start date',disclaimer:bn?'এটি সাধারণ প্রস্তুতি ও কেস-ম্যানেজমেন্ট টুল। ভিসার নিয়ম, ফি, প্রসেসিং সময় ও সিদ্ধান্ত দেশ, নাগরিকত্ব ও ব্যক্তিভেদে পরিবর্তিত হয়। আবেদন বা অর্থ প্রদানের আগে সংশ্লিষ্ট দূতাবাস/সরকারি ইমিগ্রেশন ওয়েবসাইটে যাচাই করুন।':'This is a preparation and case-management tool, not an eligibility decision or government service. Visa rules, fees, processing times and outcomes vary by destination, nationality and individual circumstances. Verify every requirement with the relevant embassy or official immigration authority before applying or paying.',saveok:bn?'ভিসা কেস সংরক্ষিত হয়েছে':'Visa case saved locally',need:bn?'ভ্রমণের উদ্দেশ্য লিখুন':'Enter the travel purpose',export:bn?'কেস এক্সপোর্ট':'Export cases',valid:bn?'৬ মাসের নিয়ম সর্বজনীন নয়। গন্তব্য দেশের সরকারি নিয়ম দেখুন।':'A six-month rule is not universal. Check the destination authority’s exact passport-validity rule.',months:bn?'ভ্রমণ শুরুর সময় থেকে পাসপোর্টে আনুমানিক মাস বাকি':'Approximate months remaining at trip start',interview:bn?'ইন্টারভিউ প্রস্তুতি':'Interview preparation',questions:bn?'নিজের তথ্য অনুযায়ী উত্তর প্রস্তুত করুন: ভ্রমণের উদ্দেশ্য কী? খরচ কে বহন করবে? কোথায় থাকবেন? দেশে ফেরার পরিকল্পনা কী?':'Prepare truthful answers based on your documents: What is the purpose of travel? Who will fund the trip? Where will you stay? What are your plans to return?',stage:bn?'কেসের ধাপ':'Case stage'};
 const saveCases=(next:VisaCase[])=>{setCases(next);localStorage.setItem('fs-visa-cases',JSON.stringify(next))};
 const saveCase=()=>{if(!purpose.trim()){setNotice(labels.need);return;}const item:VisaCase={id:'VISA-'+Date.now().toString().slice(-7),destination,category,nationality,purpose,travelDate,stage,checked,created:new Date().toISOString()};saveCases([item,...cases]);setNotice(labels.saveok)};
 const stayDays=stayFrom&&stayTo?Math.ceil((new Date(stayTo+'T00:00:00').getTime()-new Date(stayFrom+'T00:00:00').getTime())/(1000*60*60*24)):null;
 const decisionDate=submissionDate&&processingDays?new Date(new Date(submissionDate+'T00:00:00').getTime()+Number(processingDays)*86400000).toLocaleDateString(bn?'bn-BD':'en-US'):'';
 const activeDocs=category==='Work'?[...visaDocs,...workVisaChecks]:visaDocs;
 const remaining=passportExpiry&&tripStart?Math.floor((new Date(passportExpiry+'T00:00:00').getTime()-new Date(tripStart+'T00:00:00').getTime())/(1000*60*60*24*30.4375)):null;
 const exportCases=()=>{const blob=new Blob([JSON.stringify(cases,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='fly-sunnah-visa-cases.json';a.click();URL.revokeObjectURL(url)};
 const updateStage=(id:string,value:string)=>saveCases(cases.map(c=>c.id===id?{...c,stage:value}:c));
 return <div className="visa-workspace">
  <div className="section-intro page-intro"><div><div className="eyebrow">IMMIGRATION SUPPORT / VISA OPERATIONS</div><h2>{labels.title}</h2><p>{labels.intro}</p></div><button className="button-secondary" onClick={exportCases}>↓ {labels.export}</button></div>
  <div className="visa-alert"><b>!</b><p>{labels.disclaimer}</p></div>
  <div className="visa-layout">
   <section className="surface visa-panel"><div className="surface-heading"><div><div className="eyebrow">01 / CASE INTAKE</div><h3>{labels.newcase}</h3></div><span className="visa-tag">LOCAL</span></div>
    <div className="visa-form-grid">
     <div className="field"><label>{labels.destination}</label><select value={destination} onChange={e=>setDestination(e.target.value)}>{visaCountries.map(c=><option key={c}>{c}</option>)}</select></div>
     <div className="field"><label>{labels.category}</label><select value={category} onChange={e=>setCategory(e.target.value)}>{['Tourist / visitor','Business','Student','Work','Family / dependent','Transit','Medical','Religious / pilgrimage','Other'].map(x=><option key={x}>{x}</option>)}</select></div>
     <div className="field"><label>{labels.nationality}</label><input value={nationality} onChange={e=>setNationality(e.target.value)}/></div>
     <div className="field"><label>{labels.date}</label><input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)}/></div>
     <div className="field visa-wide"><label>{labels.purpose}</label><textarea rows={2} value={purpose} onChange={e=>setPurpose(e.target.value)} placeholder={bn?'ভ্রমণের কারণ ও সংক্ষিপ্ত পরিকল্পনা':'Briefly describe the travel purpose and plan'}/></div>
    </div><button className="button-primary" onClick={saveCase}>{labels.save} <span>＋</span></button>{notice&&<div className="inline-notice">{notice}</div>}
   </section>
   <section className="surface visa-panel"><div className="surface-heading"><div><div className="eyebrow">02 / DOCUMENT CONTROL</div><h3>{labels.checklist}</h3></div><span className="check-count">{checked.length}/{activeDocs.length}</span></div>
    <div className="visa-progress"><i style={{width:(checked.length/activeDocs.length*100)+'%'}}/></div>
    <div className="visa-checklist">{activeDocs.map(d=><label key={d} className="visa-check"><input type="checkbox" checked={checked.includes(d)} onChange={e=>setChecked(old=>e.target.checked?[...old,d]:old.filter(x=>x!==d))}/><span>{bn?({'Valid passport and previous passports':'বৈধ পাসপোর্ট ও পূর্ববর্তী পাসপোর্ট','Completed official application form':'সম্পূর্ণ সরকারি আবেদন ফর্ম','Recent photograph meeting official specifications':'সরকারি নির্দেশনা অনুযায়ী সাম্প্রতিক ছবি','Travel itinerary or proposed dates':'ভ্রমণ পরিকল্পনা বা সম্ভাব্য তারিখ','Accommodation details or invitation':'থাকার তথ্য বা আমন্ত্রণপত্র','Proof of funds and source of funds':'আর্থিক সামর্থ্য ও অর্থের উৎসের প্রমাণ','Employment, business or study evidence':'চাকরি, ব্যবসা বা পড়াশোনার প্রমাণ','Evidence of ties to country of residence':'বর্তমান দেশে ফিরে আসার সম্পর্ক/দায়বদ্ধতার প্রমাণ','Travel medical insurance (if required)':'প্রয়োজন হলে ভ্রমণ স্বাস্থ্যবিমা','Purpose-specific supporting documents':'ভ্রমণের উদ্দেশ্যভিত্তিক সহায়ক কাগজপত্র','Fee payment evidence from official channel':'সরকারি চ্যানেলে ফি প্রদানের প্রমাণ','Biometrics or appointment confirmation (if required)':'প্রয়োজন হলে বায়োমেট্রিক/অ্যাপয়েন্টমেন্ট নিশ্চিতকরণ'} as Record<string,string>)[d]||d:d}</span></label>)}</div>
    <p className="visa-muted">{bn?'এটি সাধারণ চেকলিস্ট; প্রতিটি ভিসা ক্যাটাগরিতে সব কাগজ প্রয়োজন হয় না।':'Generic checklist only. Not every item applies to every visa category.'}</p>
   </section>
  </div>

  <section className="surface visa-panel">
   <div className="eyebrow">05 / OFFICIAL SOURCE REGISTER</div><h3>{bn?'যাচাইকৃত সরকারি ও প্রামাণ্য উৎস':'Verified official & authoritative sources'}</h3>
   <p className="visa-muted">{bn?'প্রতিটি লিংক খোলার আগে ডোমেইন যাচাই করুন। এই তালিকা তথ্যসূত্র, ভিসার নিশ্চয়তা নয়।':'Links reviewed on 3 Dec 2026. Re-check the live page before advising or accepting payment. A source listing is not a visa guarantee.'}</p>
   <div className="official-source-list">{officialSources.map(src=><article className="official-source" key={src.url}><div className="official-source-meta"><span>{src.country}</span><small>{src.kind}</small></div><a href={src.url} target="_blank" rel="noreferrer">{src.name} ↗</a><p>{src.note}</p><small className="source-checked">{bn?'সর্বশেষ লিংক পর্যালোচনা':'Link reviewed'}: {src.verified}</small></article>)}</div>
  </section>
  <section className="surface visa-panel">
   <div className="eyebrow">06 / ICAO TD3 MRZ VALIDATOR</div><h3>{bn?'পাসপোর্ট MRZ চেক ডিজিট যাচাই':'Passport MRZ check-digit validator'}</h3>
   <p className="visa-muted">{bn?'পাসপোর্টের নিচের দুইটি ৪৪-অক্ষরের MRZ লাইন লিখুন। তথ্য শুধু এই ব্রাউজার সেশনে পরীক্ষা হয়; সংরক্ষণ বা আপলোড করা হয় না।':'Paste the two 44-character machine-readable lines from a TD3 passport. Processing happens in this browser only; the MRZ is not saved or uploaded.'}</p>
   <textarea className="mrz-input" rows={3} spellCheck={false} autoCapitalize="characters" value={mrzText} onChange={e=>setMrzText(e.target.value)} placeholder={'P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UTO7408122F1204159ZE184226B<<<<<10'}/>
   <div className="mrz-actions"><button className="button-secondary" onClick={()=>setMrzText('')}>{bn?'মুছে ফেলুন':'Clear MRZ'}</button></div>
   {mrzResult&&<div className="mrz-result"><strong className={mrzResult.valid?'mrz-pass':'mrz-fail'}>{mrzResult.valid?(bn?'চেক ডিজিট সঠিক':'Check digits pass'):(bn?'যাচাই ব্যর্থ':'Validation failed')}</strong>{'reason' in mrzResult&&<p>{mrzResult.reason}</p>}{'checks' in mrzResult&&mrzResult.checks.length>0&&<div className="mrz-checks">{mrzResult.checks.map(c=><span key={c.label} className={c.ok?'mrz-pass':'mrz-fail'}>{c.ok?'✓':'✕'} {c.label}</span>)}</div>}{'passportNumber' in mrzResult&&<p>{bn?'নথি নম্বর':'Document number'}: <b>{mrzResult.passportNumber}</b> · {bn?'ইস্যুকারী':'Issuer'}: <b>{mrzResult.issuingState}</b> · {bn?'জাতীয়তা কোড':'Nationality code'}: <b>{mrzResult.nationality}</b></p>}<p className="visa-muted">{'reason' in mrzResult&&mrzResult.reason.includes('does not authenticate')?mrzResult.reason:''}</p></div>}
   <p className="visa-muted">{bn?'গুরুত্বপূর্ণ: সঠিক MRZ চেক ডিজিট মানেই পাসপোর্ট আসল বা বৈধ প্রমাণিত নয়।':'Important: passing MRZ check digits does not prove a passport is genuine, valid, unrevoked or accepted for travel.'}</p>
  </section>

  <div className="visa-layout visa-tools-grid">
   <section className="surface visa-panel">
    <div className="eyebrow">07 / VISA COST ESTIMATOR</div><h3>{bn?'ভিসা খরচ ক্যালকুলেটর':'Visa cost estimator'}</h3>
    <p className="visa-muted">{bn?'সরকারি ফি, সার্ভিস চার্জ ও নিজের দেওয়া বিনিময় হার দিয়ে মোট খরচ হিসাব করুন।':'Estimate the total from fees you enter. This is not a live government fee or exchange-rate feed.'}</p>
    <div className="visa-form-grid">
     <div className="field"><label>{bn?'সরকারি ভিসা ফি':'Government visa fee'}</label><input type="number" min="0" step="0.01" value={visaFee} onChange={e=>setVisaFee(e.target.value)} placeholder="0.00"/></div>
     <div className="field"><label>{bn?'মুদ্রা':'Currency'}</label><select value={feeCurrency} onChange={e=>setFeeCurrency(e.target.value)}>{['USD','EUR','GBP','INR','MYR','SAR','AED','CAD','AUD','SGD','JPY','BDT'].map(code=><option key={code}>{code}</option>)}</select></div>
     <div className="field"><label>{bn?'এজেন্সি/সার্ভিস চার্জ':'Agency / service fee'}</label><input type="number" min="0" step="0.01" value={serviceFee} onChange={e=>setServiceFee(e.target.value)} placeholder="0.00"/></div>
     <div className="field"><label>{bn?'BDT-তে ১ ইউনিটের বিনিময় হার':'BDT per 1 unit (manual rate)'}</label><input type="number" min="0" step="0.0001" value={feeRate} onChange={e=>setFeeRate(e.target.value)} placeholder="1"/></div>
    </div>
    <div className="validity-result"><strong>{(Math.max(0,Number(visaFee)||0)+Math.max(0,Number(serviceFee)||0)).toFixed(2)}</strong ><span>{bn?'মোট ('+feeCurrency+')':'Total ('+feeCurrency+')'}</span></div>
    <div className="validity-result"><strong>৳{((Math.max(0,Number(visaFee)||0)+Math.max(0,Number(serviceFee)||0))*Math.max(0,Number(feeRate)||0)).toLocaleString('en-BD',{maximumFractionDigits:2})}</strong><span>{bn?'আনুমানিক বাংলাদেশি টাকা':'Estimated BDT equivalent using your rate'}</span></div>
   </section>
   <section className="surface visa-panel">
    <div className="eyebrow">08 / VISA PHOTO INSPECTOR</div><h3>{bn?'ভিসা ছবির ফাইল ইন্সপেক্টর':'Visa photo file inspector'}</h3>
    <p className="visa-muted">{bn?'ছবির পিক্সেল মাপ, অনুপাত ও ফাইল সাইজ পরীক্ষা করুন। এটি মুখ, ব্যাকগ্রাউন্ড বা সরকারি ছবির নিয়ম যাচাই করে না।':'Inspect image dimensions, aspect ratio and file size. This does not assess face position, background, image quality or destination-specific photo compliance.'}</p>
    <div className="field visa-tool-field"><label>{bn?'ছবি নির্বাচন করুন':'Choose image'}</label><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>inspectPhoto(e.target.files?.[0])}/></div>
    {photoInfo?<div className="photo-inspection-result"><b>{photoInfo.width} × {photoInfo.height} px</b><span>{bn?'অনুপাত':'Aspect ratio'}: {photoInfo.ratio}:1</span><span>{bn?'ফাইল সাইজ':'File size'}: {(photoInfo.size/1024).toFixed(1)} KB</span><small>{bn?'সরকারি নির্দিষ্ট মাপের সঙ্গে আলাদাভাবে তুলনা করুন।':'Compare these values with the destination authority’s current photo specification.'}</small></div>:<p className="visa-muted">{bn?'ছবি নির্বাচন করলে ফাইলের তথ্য এখানে দেখাবে।':'Select an image to inspect its file properties locally in your browser.'}</p>}
   </section>
  </div>
  <div className="visa-layout visa-bottom">
   <section className="surface visa-panel"><div className="surface-heading"><div><div className="eyebrow">03 / CASE PIPELINE</div><h3>{labels.tracker}</h3></div><span className="check-count">{cases.length}</span></div>
    {cases.length===0?<p className="visa-muted">{bn?'এখনো কোনো ভিসা কেস নেই।':'No visa cases saved yet.'}</p>:<div className="visa-case-list">{cases.map(c=><article className="visa-case" key={c.id}><div><b>{c.destination} · {c.category}</b><small>{c.id} / {c.nationality} / {c.travelDate||'—'}</small></div><select value={c.stage} onChange={e=>updateStage(c.id,e.target.value)} aria-label={labels.stage}>{visaStages.map(x=><option key={x}>{x}</option>)}</select></article>)}</div>}
   </section>
   <section className="surface visa-panel"><div className="eyebrow">04 / TRAVEL READINESS</div><h3>{labels.tools}</h3>
    <div className="field visa-tool-field"><label>{labels.expiry}</label><input type="date" value={passportExpiry} onChange={e=>setPassportExpiry(e.target.value)}/></div>
    <div className="field visa-tool-field"><label>{labels.start}</label><input type="date" value={tripStart} onChange={e=>setTripStart(e.target.value)}/></div>
    {remaining!==null&&<div className={'validity-result'+(remaining<0?' invalid':'')}><strong>{remaining}</strong><span>{labels.months}</span></div>}
    <p className="visa-muted">{labels.valid}</p>
    <div className="field visa-tool-field"><label>{bn?'প্রবেশের তারিখ':'Planned entry date'}</label><input type="date" value={stayFrom} onChange={e=>setStayFrom(e.target.value)}/></div>
    <div className="field visa-tool-field"><label>{bn?'বের হওয়ার তারিখ':'Planned exit date'}</label><input type="date" value={stayTo} onChange={e=>setStayTo(e.target.value)}/></div>
    {stayDays!==null&&<div className="validity-result"><strong>{stayDays}</strong><span>{bn?'পরিকল্পিত অবস্থানের দিন':'Planned stay days — check the permitted stay on your visa'}</span></div>}
    <div className="field visa-tool-field"><label>{bn?'আবেদনের জমাদানের তারিখ':'Application submission date'}</label><input type="date" value={submissionDate} onChange={e=>setSubmissionDate(e.target.value)}/></div>
    <div className="field visa-tool-field"><label>{bn?'আনুমানিক প্রসেসিং দিন (নিজে লিখুন)':'Estimated processing days (enter manually)'}</label><input type="number" min="0" max="730" value={processingDays} onChange={e=>setProcessingDays(e.target.value)} placeholder="e.g. 30"/></div>
    {decisionDate&&<div className="validity-result"><strong>{decisionDate}</strong><span>{bn?'নিজের দেওয়া সময় ধরে আনুমানিক তারিখ; সরকারি নিশ্চয়তা নয়':'Estimated date from your input only — not an official processing promise'}</span></div>}
    <div className="interview-box"><b>{labels.interview}</b><p>{labels.questions}</p></div>
   </section>
  </div>
 </div>;
}

function Metric({label,value,icon,note}:{label:string;value:number;icon:string;note:string}){return <article className="metric-card"><div className="metric-top"><span>{label}</span><i>{icon}</i></div><strong>{value.toLocaleString()}</strong><p>{note}</p></article>}
function ApplicantTable({items,onStage,lang,t}:{items:Applicant[];onStage:(id:string,stage:string)=>void;lang:Lang;t:typeof copy.en}){return <div className="table-scroll"><table className="data-table"><thead><tr><th>{t.ref}</th><th>{t.person}</th><th>{t.service}</th><th>{t.stage}</th><th>{t.updated}</th></tr></thead><tbody>{items.length?items.map(x=><tr key={x.id}><td><span className="ref-tag">{x.id}</span></td><td className="person-cell">{x.name}</td><td>{lang==='bn'?serviceBn[services.indexOf(x.service)]||x.service:x.service}</td><td><select className={`stage-select ${x.stage==='Completed'?'stage-done':''}`} value={x.stage} onChange={e=>onStage(x.id,e.target.value)}>{stages.map(s=><option key={s} value={s}>{lang==='bn'?stageBn[s]:s}</option>)}</select></td><td className="date-cell">{x.updated}</td></tr>):<tr><td colSpan={5} className="empty-state">{items.length===0?t.empty:t.noResults}</td></tr>}</tbody></table></div>}
function Marketing({lang,t}:{lang:Lang;t:typeof copy.en}){const [kind,setKind]=useState('Social caption');const [topic,setTopic]=useState(lang==='bn'?'স্বচ্ছ ভ্রমণ পরিকল্পনা':'Transparent travel planning');const [out,setOut]=useState('');const [notice,setNotice]=useState('');const generate=()=>setOut((lang==='bn'?({ 'Social caption':t.social,'Service explainer':t.explainer,'Campaign headline':t.headline } as Record<string,string>)[kind]:kind)+' — '+topic+'\n\n'+t.draftBody);return <section className="surface page-surface studio-surface"><div className="eyebrow">BRAND COMMUNICATION / 04</div><h2>{t.contentTitle}</h2><p className="privacy-intro">{t.contentIntro}</p><div className="studio-fields"><div className="field"><label>{t.format}</label><select value={kind} onChange={e=>setKind(e.target.value)}><option value="Social caption">{t.social}</option><option value="Service explainer">{t.explainer}</option><option value="Campaign headline">{t.headline}</option></select></div><div className="field"><label>{t.topic}</label><input value={topic} onChange={e=>setTopic(e.target.value)}/></div></div><button className="button-primary" onClick={generate}>{t.generate} <span>✳</span></button><textarea className="draft-area" value={out} onChange={e=>setOut(e.target.value)} placeholder={t.draft}/><div className="draft-actions"><span>{lang==='bn'?'প্রকাশের আগে যাচাই করুন':'Always fact-check before publishing.'}</span><button className="button-secondary" onClick={()=>{navigator.clipboard?.writeText(out);setNotice(t.copied)}}>▣ {t.copy}</button></div>{notice&&<div className="inline-notice">{notice}</div>}</section>}


export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path === '/app' || path.startsWith('/app/') ? <NexusApp /> : <PublicSite />;
}
