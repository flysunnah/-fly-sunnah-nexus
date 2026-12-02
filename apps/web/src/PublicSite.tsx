import { useState } from 'react';
import './public-site.css';

type Lang = 'en' | 'bn';

const content = {
  en: {
    nav: ['Our services', 'How it works', 'Why Fly Sunnah', 'FAQs'],
    eyebrow: 'TRAVEL WITH CLARITY',
    headline: 'The world is closer\nthan you think.',
    lead: 'Thoughtful travel support, clear information and a process you can understand — from your first question to the journey ahead.',
    explore: 'Explore our services', workspace: 'Open workspace', trust: 'A more considered way to travel',
    label: 'YOUR JOURNEY, WELL PLANNED', section: 'Travel support, built around you',
    intro: 'One place for the essentials. Practical guidance, transparent next steps and support shaped around your plans.',
    services: [
      ['01', 'Flight reservations', 'Compare journey options and organise flight reservations with clear itinerary details.'],
      ['02', 'Stay & accommodation', 'Find accommodation options that fit your route, timing and travel needs.'],
      ['03', 'Tours & experiences', 'Plan meaningful trips with practical itineraries and realistic expectations.'],
      ['04', 'Tourist visa guidance', 'Understand destination requirements, documents and official application steps.'],
      ['05', 'Work permit guidance', 'Explore legitimate pathways, eligibility considerations and document preparation.'],
      ['06', 'Umrah journeys', 'Organise the essential travel details for a considered and well-prepared journey.']
    ],
    process: 'A clear process. No unnecessary surprises.',
    steps: [['01','Tell us your plans','Share where you want to go, when you plan to travel and what support you need.'],['02','Understand your options','We explain requirements, practical choices, costs and the next steps before you proceed.'],['03','Move forward with clarity','Keep track of the agreed process and receive updates as your arrangements progress.']],
    promise: 'Clarity over claims. Always.',
    promiseText: 'Travel rules and visa decisions belong to the relevant authorities. We explain processes, help organise information and never promise an outcome that no agency can control.',
    points: ['Straightforward information','No guaranteed-visa claims','Requirements checked against official sources','Respect for your time, documents and decisions'],
    cta: 'Start with a clear conversation',
    ctaText: 'Tell us what you are planning. We will help you understand the next practical step.',
    faq: 'Questions, answered plainly',
    faqs: [['Can you guarantee a visa?', 'No. Visa decisions are made only by the relevant government authority. We can help explain requirements and organise supporting information, but cannot guarantee approval.'],['Are requirements the same for everyone?', 'No. Requirements depend on destination, nationality, residence, travel purpose and individual circumstances. Always confirm the latest rules with the official authority.'],['Can I manage my enquiry online?', 'The Nexus workspace is available for internal operations. Public enquiry and booking workflows will be enabled only when their supporting systems are connected and verified.']],
    footer: 'Thoughtful travel. Clear next steps.', legal: 'Information is general guidance, not legal or immigration advice.',
    language: 'বাংলা', badge: 'INDEPENDENT TRAVEL SUPPORT'
  },
  bn: {
    nav: ['আমাদের সেবা', 'যেভাবে কাজ করি', 'কেন Fly Sunnah', 'প্রশ্নোত্তর'],
    eyebrow: 'স্বচ্ছ পরিকল্পনায় ভ্রমণ',
    headline: 'পৃথিবী আপনার\nভাবনার চেয়েও কাছে।',
    lead: 'প্রথম প্রশ্ন থেকে যাত্রার প্রস্তুতি পর্যন্ত—পরিষ্কার তথ্য, বাস্তবসম্মত পরামর্শ এবং সহজে বোঝা যায় এমন প্রক্রিয়ায় ভ্রমণ সহায়তা।',
    explore: 'সেবাগুলো দেখুন', workspace: 'ওয়ার্কস্পেস খুলুন', trust: 'ভ্রমণে আরও দায়িত্বশীল দৃষ্টিভঙ্গি',
    label: 'আপনার যাত্রা, পরিকল্পিতভাবে', section: 'আপনার প্রয়োজনকে ঘিরে ভ্রমণ সহায়তা',
    intro: 'প্রয়োজনীয় সেবা এক জায়গায়। বাস্তবসম্মত পরামর্শ, স্বচ্ছ পরবর্তী ধাপ এবং আপনার পরিকল্পনাভিত্তিক সহায়তা।',
    services: [
      ['01','ফ্লাইট রিজার্ভেশন','রুট, সময় ও ভ্রমণ পরিকল্পনা অনুযায়ী ফ্লাইটের বিকল্প এবং রিজার্ভেশন ব্যবস্থাপনা।'],
      ['02','হোটেল ও আবাসন','আপনার গন্তব্য, সময় ও প্রয়োজন অনুযায়ী আবাসনের বিকল্প খুঁজে নিতে সহায়তা।'],
      ['03','ট্যুর ও অভিজ্ঞতা','বাস্তবসম্মত ভ্রমণসূচি ও প্রয়োজনীয় প্রস্তুতিসহ অর্থবহ ভ্রমণ পরিকল্পনা।'],
      ['04','ট্যুরিস্ট ভিসা সহায়তা','গন্তব্যভিত্তিক শর্ত, প্রয়োজনীয় কাগজপত্র ও সরকারি আবেদনপ্রক্রিয়া বুঝতে সহায়তা।'],
      ['05','ওয়ার্ক পারমিট পরামর্শ','বৈধ সুযোগ, যোগ্যতার বিষয় এবং ডকুমেন্ট প্রস্তুতির প্রাথমিক দিকনির্দেশনা।'],
      ['06','উমরাহ ভ্রমণ','সুশৃঙ্খল ও প্রস্তুতিমূলক যাত্রার জন্য প্রয়োজনীয় ভ্রমণ ব্যবস্থাপনা।']
    ],
    process: 'পরিষ্কার প্রক্রিয়া। অপ্রয়োজনীয় চমক নয়।',
    steps: [['০১','আপনার পরিকল্পনা জানান','কোথায়, কখন যেতে চান এবং কী ধরনের সহায়তা প্রয়োজন তা জানান।'],['০২','বিকল্পগুলো বুঝে নিন','এগোনোর আগে শর্ত, সম্ভাব্য বিকল্প, খরচ ও পরবর্তী ধাপ ব্যাখ্যা করা হবে।'],['০৩','স্বচ্ছভাবে এগিয়ে যান','সম্মত প্রক্রিয়ার অগ্রগতি ও প্রয়োজনীয় আপডেট অনুসরণ করুন।']],
    promise: 'অতিরঞ্জিত দাবি নয়, স্বচ্ছতাই অগ্রাধিকার।',
    promiseText: 'ভিসার নিয়ম ও সিদ্ধান্ত সংশ্লিষ্ট কর্তৃপক্ষের বিষয়। আমরা প্রক্রিয়া বুঝিয়ে দিই, তথ্য গোছাতে সহায়তা করি; কোনো নিয়ন্ত্রণহীন ফলাফলের নিশ্চয়তা দিই না।',
    points: ['সহজ ও পরিষ্কার তথ্য','ভিসার নিশ্চয়তার ভুয়া দাবি নয়','সরকারি উৎসের সঙ্গে শর্ত যাচাই','আপনার সময়, নথি ও সিদ্ধান্তের প্রতি সম্মান'],
    cta: 'পরিষ্কার আলোচনা দিয়ে শুরু করুন',
    ctaText: 'আপনার পরিকল্পনা জানান। পরবর্তী বাস্তবসম্মত ধাপটি বুঝতে আমরা সহায়তা করব।',
    faq: 'সাধারণ প্রশ্নের সরাসরি উত্তর',
    faqs: [['ভিসা কি নিশ্চিত করে দিতে পারবেন?','না। ভিসার সিদ্ধান্ত কেবল সংশ্লিষ্ট সরকারি কর্তৃপক্ষ নেয়। আমরা শর্ত বুঝতে ও প্রয়োজনীয় তথ্য গোছাতে সহায়তা করতে পারি, অনুমোদনের নিশ্চয়তা দিতে পারি না।'],['সবার জন্য কি একই নিয়ম?','না। গন্তব্য, জাতীয়তা, বসবাসের দেশ, ভ্রমণের উদ্দেশ্য ও ব্যক্তিগত পরিস্থিতি অনুযায়ী শর্ত ভিন্ন হয়। সর্বশেষ নিয়ম সরকারি উৎসে যাচাই করুন।'],['অনলাইনে কি আমার আবেদন পরিচালনা করতে পারব?','Nexus ওয়ার্কস্পেস বর্তমানে অভ্যন্তরীণ কার্যক্রমের জন্য। প্রয়োজনীয় সিস্টেম সংযুক্ত ও যাচাই হওয়ার পরই পাবলিক আবেদন ও বুকিং সুবিধা চালু করা হবে।']],
    footer: 'পরিকল্পিত ভ্রমণ। পরিষ্কার পরবর্তী ধাপ।', legal: 'এ তথ্য সাধারণ দিকনির্দেশনা; আইনি বা অভিবাসন পরামর্শ নয়।',
    language: 'English', badge: 'স্বতন্ত্র ভ্রমণ সহায়তা'
  }
};

export default function PublicSite() {
  const [lang, setLang] = useState<Lang>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];
  const ids = ['services','process','promise','faqs'];
  return <div className="public-site">
    <header className="public-header" id="top">
      <a className="public-brand" href="/" aria-label="Fly Sunnah home">
        <img src="https://i.ibb.co.com/rRfv4PPd/fslogo.png" alt="Fly Sunnah logo" />
        <span><b>FLY SUNNAH</b><small>TRAVEL · VISA · EXPERIENCES</small></span>
      </a>
      <button className="public-menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>☰</button>
      <nav className={menuOpen?'public-nav is-open':'public-nav'} aria-label="Main navigation">
        {t.nav.map((item,i)=><a key={ids[i]} href={'#'+ids[i]} onClick={()=>setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="public-actions">
        <button className="public-language" onClick={()=>setLang(lang==='en'?'bn':'en')}>{t.language}</button>
        <a className="public-app-link" href="/app">{t.workspace}<span>↗</span></a>
      </div>
    </header>
    <main>
      <section className="public-hero">
        <div className="hero-grain" aria-hidden="true"/>
        <div className="hero-copy">
          <div className="public-eyebrow"><i/>{t.eyebrow}</div>
          <h1>{t.headline.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h1>
          <p>{t.lead}</p>
          <div className="hero-actions"><a className="gold-button" href="#services">{t.explore}<span>↗</span></a><a className="quiet-link" href="/app">{t.workspace} <span>→</span></a></div>
          <div className="hero-footnote"><span>✳</span>{t.trust}</div>
        </div>
        <div className="hero-visual" aria-label="Abstract illustration of a global travel route">
          <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-globe"><div className="globe-longitude"/><div className="globe-latitude"/><span>F.</span></div>
          <div className="route-line"/><div className="route-point point-a"/><div className="route-point point-b"/><div className="visual-coordinate coord-a">23° 48′ N<br/>90° 24′ E</div><div className="visual-coordinate coord-b">A WORLD OF<br/>POSSIBILITIES</div>
          <div className="visual-stamp">{t.badge}</div>
        </div>
        <div className="hero-index"><span>01</span> / 04</div>
      </section>
      <section className="public-services public-section" id="services">
        <div className="public-section-head"><div><div className="public-kicker">{t.label}</div><h2>{t.section}</h2></div><p>{t.intro}</p></div>
        <div className="public-service-grid">{t.services.map(([n,title,desc])=><article className="public-service" key={n}><div className="service-meta"><span>{n}</span><span>{['↗','⌂','✳','◎','⌁','☾'][Number(n)-1]}</span></div><h3>{title}</h3><p>{desc}</p><a href="/app">{lang==='en'?'Explore in workspace':'ওয়ার্কস্পেসে দেখুন'} <span>→</span></a></article>)}</div>
      </section>
      <section className="public-process public-section" id="process">
        <div className="public-section-head"><div><div className="public-kicker">THE FLY SUNNAH APPROACH</div><h2>{t.process}</h2></div></div>
        <div className="process-grid">{t.steps.map(([n,title,desc])=><article className="process-step" key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <section className="public-promise public-section" id="promise">
        <div className="promise-mark">F<span>.</span></div><div className="promise-copy"><div className="public-kicker">{t.trust}</div><h2>{t.promise}</h2><p>{t.promiseText}</p></div>
        <ul>{t.points.map(p=><li key={p}><span>✓</span>{p}</li>)}</ul>
      </section>
      <section className="public-cta public-section"><div><div className="public-kicker">FLY SUNNAH / YOUR NEXT CHAPTER</div><h2>{t.cta}</h2><p>{t.ctaText}</p></div><a className="gold-button" href="/app">{t.workspace}<span>↗</span></a></section>
      <section className="public-faq public-section" id="faqs"><div><div className="public-kicker">GOOD TO KNOW</div><h2>{t.faq}</h2></div><div className="faq-list">{t.faqs.map(([q,a])=><details key={q}><summary>{q}<span>＋</span></summary><p>{a}</p></details>)}</div></section>
    </main>
    <footer className="public-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <a className="public-footer-brand" href="/" aria-label="Fly Sunnah home"><img src="https://i.ibb.co.com/rRfv4PPd/fslogo.png" alt=""/><span><b>FLY SUNNAH</b><small>TRAVEL · VISA · EXPERIENCES</small></span></a>
          <p>{t.footer}</p><small className="footer-legal">{t.legal}</small>
        </div>
        <div className="footer-link-column"><h3>{lang==='en'?'Explore':'এক্সপ্লোর'}</h3><a href="#services">{lang==='en'?'Our services':'আমাদের সেবা'}</a><a href="/app">{lang==='en'?'Visa tools workspace':'ভিসা টুলস ওয়ার্কস্পেস'}</a><a href="#process">{lang==='en'?'How it works':'যেভাবে কাজ করি'}</a></div>
        <div className="footer-link-column"><h3>{lang==='en'?'About':'আমাদের সম্পর্কে'}</h3><a href="#promise">{lang==='en'?'Our approach':'আমাদের নীতি'}</a><a href="#faqs">{lang==='en'?'FAQs':'প্রশ্নোত্তর'}</a><a href="/app">{lang==='en'?'Operations workspace':'অপারেশনস ওয়ার্কস্পেস'}</a></div>
        <div className="footer-social-column"><h3>{lang==='en'?'Follow Fly Sunnah':'সোশ্যাল মিডিয়ায়'}</h3><p>{lang==='en'?'Travel updates and practical guidance.':'ভ্রমণ আপডেট ও প্রয়োজনীয় দিকনির্দেশনা।'}</p><div className="social-links" aria-label="Fly Sunnah social media">
          <a href="https://facebook.com/flysunnah" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z"/></svg></a>
          <a href="https://instagram.com/flysunnah" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" className="icon-fill"/></svg></a>
          <a href="https://youtube.com/@flysunnah" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8a3 3 0 0 0-2-2c-1.6-.5-7-.5-7-.5s-5.4 0-7 .5a3 3 0 0 0-2 2A31 31 0 0 0 2.5 12 31 31 0 0 0 3 16a3 3 0 0 0 2 2c1.6.5 7 .5 7 .5s5.4 0 7-.5a3 3 0 0 0 2-2 31 31 0 0 0 .5-4 31 31 0 0 0-.5-4Z"/><path d="m10 9 5 3-5 3Z" className="icon-cut"/></svg></a>
          <a href="https://bsky.app/profile/fly-sunnah.bsky.social" target="_blank" rel="noreferrer" aria-label="Bluesky" title="Bluesky"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3c2.8 2.1 5.7 6.3 7 8.5C13.3 9.3 16.2 5.1 19 3c2-1.5 4.2-.7 3.7 2.8-.4 2.7-2.1 4.6-4.2 5.2 2.4.4 3.5 2.1 2.7 4.4-1.1 3.2-4.2 3.5-6.4 1.4-1.1-1-2.1-2.6-2.8-4.1-.7 1.5-1.7 3.1-2.8 4.1-2.2 2.1-5.3 1.8-6.4-1.4-.8-2.3.3-4 2.7-4.4C3.4 10.4 1.7 8.5 1.3 5.8.8 2.3 3 1.5 5 3Z"/></svg></a>
          <a href="https://github.com/flysunnah" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.4-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7s-1.2-.4-3.9 1.4a13.5 13.5 0 0 0-7.1 0C5.1.8 3.9 1.2 3.9 1.2a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.7V22"/></svg></a>
        </div></div>
      </div>
      <div className="public-footer-bottom"><span>© {new Date().getFullYear()} FLY SUNNAH. ALL RIGHTS RESERVED.</span><span>@flysunnah</span><a href="#top">{lang==='en'?'BACK TO TOP ↑':'উপরে যান ↑'}</a></div>
    </footer>
  </div>;
}
