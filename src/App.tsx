import { useEffect, useRef, useState, type FormEvent } from 'react'

const phone = '011 053 6729'
const tel = 'tel:+27110536729'
const address = 'South Point Towers, 41 De Korte St, Braamfontein, Johannesburg, 2001, South Africa'
const mapQuery = encodeURIComponent(address)
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const frame = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[64px]'
const action = 'inline-flex min-h-[52px] items-center justify-center gap-3 px-5 py-3.5 text-sm font-bold transition-colors'
const field = 'mt-2 block min-h-12 w-full border border-[#c6cbce] bg-stone px-3.5 py-3 text-sm text-ink placeholder:text-ash focus:border-coal'
const nav = [
  ['Operations', '#operations'], ['About Us', '#about'], ['Safety & Compliance', '#safety'],
  ['Location', '#location'], ['Enquire', '#enquire'],
]
const operations = [
  { name: 'Mineral Extraction & Processing', image: 'extraction', alt: 'Excavator working beside a rock face', text: 'Efficient, sustainable resource recovery adhering to strict South African mining standards.' },
  { name: 'Bulk Commodity Supply', image: 'supply', alt: 'Conveyor and aggregate stockpiles at a mine', text: 'Reliable sourcing and logistics for industrial, energy, and commercial buyers.' },
  { name: 'Joint Ventures & Partnerships', image: 'partnerships', alt: 'Two mining personnel surveying an open pit', text: 'Long-term strategic collaborations with landowners, contractors, and off-take partners.' },
  { name: 'Site Operations & Logistics', image: 'logistics', alt: 'Heavy haul truck on a mine road', text: 'End-to-end operational management, haulage coordination, and quality assurance.' },
]
const enquiryTypes = ['Commodity / Off-Take Enquiry', 'Joint Venture / Partnership', 'Supplier / Contractor Registration', 'General Corporate Enquiry']

const shapes = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  diagonal: <><path d="M6 18 18 6M8 6h10v10"/></>,
  down: <><path d="M12 4v15m-6-6 6 6 6-6"/></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.7 2Z"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.8 1.2 6.9-6.2-3.2-6.2 3.2L7 14.1l-5-4.8 6.9-1L12 2Z"/>,
  shield: <><path d="M12 22s8-3.4 8-10V5l-8-3-8 3v7c0 6.6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  time: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  mountain: <path d="m2 19 7-12 3 5 2-3 8 10H2Zm5-9 2 3 2-2"/>,
}

function Icon({ name, size = 20 }: { name: keyof typeof shapes; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{shapes[name]}</svg>
}

function Photo({ name, alt, className = '', eager = false, fallback = true }: { name: string; alt: string; className?: string; eager?: boolean; fallback?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`${className} flex items-center justify-center bg-[#353a3e] text-white`} role={fallback ? 'img' : undefined} aria-label={fallback ? alt : undefined}>{fallback && <span className="inline-flex items-center gap-2 p-4 text-sm"><Icon name="mountain"/> Photograph unavailable</span>}</div>
  return <img className={className} src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)}/>
}

function Brand() {
  return <a href="#top" className="inline-flex min-h-12 items-center gap-3 text-white" aria-label="Waterfalls Group home">
    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center border border-[#8d9397] font-display text-[17px] font-extrabold tracking-[-.10em]"><span className="-translate-x-px">WG</span></span>
    <span><span className="block font-display text-sm font-extrabold tracking-[.12em]">WATERFALLS GROUP</span><span className="mt-0.5 block text-sm text-[#d2d5d7]">(Pty) Ltd · Johannesburg</span></span>
  </a>
}

function Label({ number, children }: { number: string; children: string }) {
  return <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[.14em]"><span className="font-mono font-medium tracking-normal">{number}</span><span aria-hidden="true" className="h-px w-6 bg-current"/>{children}</p>
}

function Header({ onPartner }: { onPartner: () => void }) {
  const [menu, setMenu] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!menu) return
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menu])
  return <header className="sticky top-0 z-30 border-b border-white/15 bg-coal text-white">
    <div className={`${frame} flex min-h-[76px] items-center justify-between gap-6`}>
      <Brand/>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
        {nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-[#e2e4e5] hover:text-white hover:underline hover:underline-offset-4">{label}</a>)}
      </nav>
      <a href="#enquire" onClick={onPartner} className={`${action} hidden shrink-0 bg-white !min-h-11 py-2 text-ink hover:bg-[#d9dce0] lg:inline-flex`}>Partner With Us <Icon name="diagonal" size={17}/></a>
      <button ref={toggle} type="button" className="grid size-11 shrink-0 place-items-center border border-white/35 lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-controls="mobile-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'}/></button>
    </div>
    <nav hidden={!menu} id="mobile-nav" aria-label="Mobile navigation" className={`${frame} absolute inset-x-0 top-full border-t border-white/15 bg-coal pb-5 lg:hidden`}>
      {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-11 items-center border-b border-white/15 text-sm">{label}</a>)}
      <a href="#enquire" onClick={() => { setMenu(false); onPartner() }} className={`${action} mt-4 bg-white text-ink`}>Partner With Us <Icon name="diagonal" size={17}/></a>
    </nav>
  </header>
}

function Hero({ onSupply }: { onSupply: () => void }) {
  const trust = [
    { icon: 'star', title: '5.0 ★ Google Rated', description: 'Trusted by industry partners & visitors', href: '#feedback' },
    { icon: 'pin', title: 'Johannesburg HQ', description: 'South Point Towers, 41 De Korte St', href: '#location' },
    { icon: 'shield', title: 'Safety & Compliance', description: 'Zero-harm operational standards', href: '#safety' },
  ] as const
  return <>
    <section aria-labelledby="hero-title" className="relative isolate bg-coal text-white">
      <Photo name="hero" alt="" eager fallback={false} className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_54%]"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,15,18,.96)_0%,rgba(12,15,18,.86)_28%,rgba(12,15,18,.56)_59%,rgba(12,15,18,.15)_100%),linear-gradient(0deg,rgba(12,15,18,.75),transparent_34%)]"/>
      <div className={`${frame} relative flex min-h-[600px] items-center pb-24 pt-16 sm:pt-20 lg:min-h-[636px] lg:pb-[120px]`}>
        <div className="max-w-[840px]">
          <p className="mb-7 flex max-w-[610px] items-center gap-3 text-sm font-bold uppercase leading-relaxed tracking-[.13em] text-[#e0e2e3]"><span className="h-px w-7 shrink-0 bg-[#e0e2e3]" aria-hidden="true"/> South Point Towers, Braamfontein · Mining &amp; Resources</p>
          <h1 id="hero-title" className="text-[clamp(2.55rem,5.35vw,5rem)] font-extrabold leading-[1.03] tracking-[-.065em]">
            <span className="block">Responsible Mining</span>
            <span className="block">&amp; Mineral Supply</span>
            <span className="block text-[#d3d7d9]">Across South Africa.</span>
          </h1>
          <p className="mt-6 max-w-[530px] text-base leading-[1.7] text-[#e2e5e7] sm:text-[17px]">Headquartered in Johannesburg—delivering reliable mineral extraction, bulk resource supply, and safety-driven mining operations.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#enquire" onClick={onSupply} className={`${action} bg-white text-ink hover:bg-[#d9dce0]`}>Corporate &amp; Supply Enquiries <Icon name="arrow" size={18}/></a>
            <a href={tel} className={`${action} border border-white/60 bg-coal/55 text-white hover:bg-coal`}><Icon name="phone" size={16}/> Call {phone}</a>
          </div>
        </div>
        <div className="absolute bottom-[86px] right-[64px] hidden items-center gap-3 text-sm font-semibold tracking-[.12em] text-white xl:flex"><span className="h-px w-8 bg-white/80"/><span>01 / MINING &amp; RESOURCES</span></div>
      </div>
    </section>
    <div className={`${frame} relative z-10 -mt-10`}>
      <div className="grid divide-y divide-rule border border-rule bg-white shadow-[0_14px_35px_-27px_#14191f99] md:grid-cols-3 md:divide-x md:divide-y-0">
        {trust.map(({ icon, title, description, href }) => <a key={title} href={href} className="group flex min-h-[93px] items-center gap-4 px-4 py-4 hover:bg-stone sm:px-6 lg:gap-[18px] lg:px-7">
          <span className="grid size-11 shrink-0 place-items-center border border-rule bg-stone"><Icon name={icon} size={21}/></span>
          <span className="flex-1"><strong className="block font-display text-[15px] font-extrabold sm:text-base">{title}</strong><span className="mt-1 block text-sm leading-snug text-ash">{description}</span></span>
          <span className="hidden text-ash group-hover:text-ink lg:block"><Icon name="diagonal" size={16}/></span>
        </a>)}
      </div>
    </div>
  </>
}

function Operations() {
  return <section id="operations" className={`${frame} pb-20 pt-[70px] lg:pb-24 lg:pt-[86px]`}>
    <div className="mb-8 grid gap-4 md:grid-cols-[1.25fr_.75fr] md:items-end lg:mb-10">
      <div><Label number="01">Our Operations</Label><h2 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-[-.055em] sm:text-5xl">Mining &amp; Resource<br className="hidden sm:block"/> Capabilities.</h2></div>
      <p className="max-w-md text-base leading-relaxed text-ash md:justify-self-end">From mineral extraction to bulk supply, we support partners across the mining value chain in South Africa.</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {operations.map((op, index) => <article key={op.name} className="overflow-hidden border border-rule bg-white">
        <div className="relative bg-coal"><Photo name={op.image} alt={op.alt} className="aspect-[1.6] w-full object-cover grayscale"/><span className="absolute bottom-0 left-0 bg-coal px-3 py-2 font-mono text-sm text-white">0{index + 1}</span></div>
        <div className="p-5"><h3 className="max-w-[220px] text-xl font-extrabold leading-tight tracking-[-.03em]">{op.name}</h3><p className="mt-3 text-sm leading-relaxed text-ash">{op.text}</p></div>
      </article>)}
    </div>
  </section>
}

function About() {
  return <section id="about" className="border-y border-rule bg-white">
    <div className={`${frame} grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-[70px] lg:py-24`}>
      <figure className="relative self-start">
        <Photo name="office" alt="Illustrative photograph of a modern Braamfontein office tower" className="aspect-[1.18] w-full object-cover object-center grayscale"/>
        <figcaption className="absolute -bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 bg-coal px-4 py-4 text-sm font-semibold text-white sm:left-5"><Icon name="pin" size={18}/> Braamfontein Corporate Head Office</figcaption>
      </figure>
      <div>
        <Label number="02">About Waterfalls Group</Label>
        <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-.055em] sm:text-[46px]">Committed to Long-Term Partnerships &amp; Operational Excellence</h2>
        <p className="mt-5 text-base leading-[1.7] text-ash">Waterfalls Group (Pty) Ltd is a mining and mineral resources company based at South Point Towers in Johannesburg. We work with buyers, contractors, and industry partners to build dependable supply chains.</p>
        <article id="safety" className="mt-6 flex gap-3 border-l-2 border-coal bg-stone p-4">
          <Icon name="shield" size={22}/>
          <div><h3 className="text-base font-extrabold">Safety &amp; Compliance</h3><p className="mt-1 text-sm leading-relaxed text-ash">Our focus is a safe workplace, with zero harm as the goal and South African mining standards guiding site operations.</p></div>
        </article>
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-rule pt-5">
          {[['5.0★', 'Partner Rating'], ['JHB CBD', 'Corporate Office'], ['100%', 'Compliance Driven']].map(([value, label]) => <div key={label}><p className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">{value}</p><p className="mt-1 text-sm text-ash">{label}</p></div>)}
        </div>
      </div>
    </div>
  </section>
}

function Location() {
  return <section id="location" className={`${frame} py-16 lg:py-24`}>
    <Label number="03">Feedback &amp; Location</Label>
    <h2 className="mb-8 mt-4 text-4xl font-extrabold leading-tight tracking-[-.055em] sm:text-5xl">Visit us in Johannesburg.</h2>
    <div className="grid gap-5 lg:grid-cols-2">
      <article id="feedback" className="border border-rule bg-white p-6 sm:p-8">
        <h3 className="text-xl font-extrabold tracking-tight">Client Feedback</h3>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 bg-stone p-4"><strong className="font-display text-4xl font-extrabold">5.0</strong><div><p className="text-lg tracking-widest" aria-label="Five out of five stars">★★★★★</p><p className="text-sm text-ash">Google Rating</p></div></div>
        <div className="divide-y divide-rule">
          {[['Best service.', 'Mahlatse Mashigo'], ['Thank you very much for visiting our company. Looking forward to doing long-term business.', 'Waterfalls Group Management']].map(([quote, source]) => <figure key={source} className="py-5 last:pb-0"><blockquote className="text-base font-medium leading-relaxed">“{quote}”</blockquote><figcaption className="mt-2 text-sm text-ash">— {source}</figcaption></figure>)}
        </div>
      </article>
      <article className="overflow-hidden border border-rule bg-white">
        <div className="relative bg-[#e1e3e5]">
          <iframe title="Map of Waterfalls Group at South Point Towers" className="block h-56 w-full border-0 grayscale sm:h-64" src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
          <a href={mapLink} target="_blank" rel="noreferrer" className="absolute right-3 top-3 inline-flex min-h-11 items-center gap-2 border border-rule bg-white px-3 text-sm font-bold text-ink shadow-sm hover:bg-stone">Get directions <Icon name="diagonal" size={16}/></a>
        </div>
        <div className="p-5 sm:px-7">
          <h3 className="text-xl font-extrabold tracking-tight">South Point Towers</h3>
          <address className="mt-2 text-sm not-italic leading-relaxed text-ash">41 De Korte St, Braamfontein, Johannesburg, 2001, South Africa</address>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-0">
            <a href={tel} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"><Icon name="phone" size={16}/> {phone}</a>
            <span className="inline-flex min-h-11 items-center gap-2 text-sm text-ash"><Icon name="time" size={17}/> Mon–Fri: closes 5:00 PM</span>
          </div>
        </div>
      </article>
    </div>
  </section>
}

function Enquire({ type, setType }: { type: string; setType: (type: string) => void }) {
  const [submission, setSubmission] = useState<{ name: string; type: string } | null>(null)
  const status = useRef<HTMLParagraphElement>(null)
  useEffect(() => { if (submission) status.current?.focus() }, [submission])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    setSubmission({ name: String(values.get('name')).trim(), type })
    form.reset()
    setType('')
  }
  return <section id="enquire" className="border-t border-rule bg-[#e8eaeb]">
    <div className={`${frame} grid gap-8 py-16 lg:grid-cols-[.78fr_1.22fr] lg:gap-16 lg:py-24`}>
      <div>
        <Label number="04">Work With Us</Label>
        <h2 className="mt-4 max-w-md text-4xl font-extrabold leading-[1.04] tracking-[-.055em] sm:text-5xl lg:text-[57px]">Corporate &amp; Trade Enquiries.</h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-ash">Tell us what you’re looking for, whether it’s bulk mineral supply, a joint venture, or becoming a supplier.</p>
        <a href={tel} className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-bold underline-offset-4 hover:underline"><span className="grid size-11 place-items-center border border-[#bcc1c4]"><Icon name="phone" size={17}/></span> Call {phone}</a>
      </div>
      <form onSubmit={submit} className="grid gap-x-4 gap-y-5 border border-rule bg-white p-5 sm:grid-cols-2 sm:p-8">
        {[
          ['Full Name', 'name', 'text', 'name', 'Your full name'],
          ['Company / Organisation', 'company', 'text', 'organization', 'Your company name'],
          ['Phone Number', 'phone', 'tel', 'tel', 'Your contact number'],
          ['Email Address', 'email', 'email', 'email', 'name@company.com'],
        ].map(([label, name, inputType, autoComplete, placeholder]) => <label key={name} className="text-sm font-semibold">{label}<input className={field} name={name} type={inputType} autoComplete={autoComplete} placeholder={placeholder} required pattern={inputType === 'text' ? '.*\\S.*' : undefined}/></label>)}
        <label className="text-sm font-semibold sm:col-span-2">Enquiry Type
          <select required name="type" value={type} onChange={event => setType(event.target.value)} className={field}><option value="" disabled>Select an enquiry type</option>{enquiryTypes.map(option => <option key={option}>{option}</option>)}</select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Message Details<textarea required name="message" className={`${field} min-h-28 resize-y`} placeholder="Tell us a little about your requirements…" /></label>
        <button className={`${action} w-full bg-coal text-white hover:bg-[#333b42] sm:col-span-2`} type="submit">Submit Enquiry <Icon name="arrow" size={18}/></button>
        {submission && <p ref={status} tabIndex={-1} role="status" className="flex items-start gap-3 border border-rule bg-stone p-4 text-sm leading-relaxed sm:col-span-2"><Icon name="check" size={19}/><span>Thanks, {submission.name}. Your {submission.type.toLowerCase()} was captured in this preview, but not sent. To reach our team, call <a className="font-semibold underline" href={tel}>{phone}</a>.</span></p>}
      </form>
    </div>
  </section>
}

function Footer() {
  return <footer className="bg-coal text-white">
    <div className={`${frame} grid gap-9 py-12 md:grid-cols-[1.15fr_.8fr_1fr] lg:py-16`}>
      <div><Brand/><p className="mt-4 text-sm leading-relaxed text-[#d2d5d7]">Waterfalls Group (Pty) Ltd<br/>Mining &amp; Mineral Resources Company</p></div>
      <div><h2 className="text-base font-extrabold">Quick Links</h2><ul className="mt-2 grid grid-cols-2 gap-x-3 md:grid-cols-1 xl:grid-cols-2">{nav.map(([label, href]) => <li key={href}><a className="inline-flex min-h-11 items-center text-sm text-[#d2d5d7] hover:text-white hover:underline" href={href}>{label}</a></li>)}</ul></div>
      <div><h2 className="text-base font-extrabold">Johannesburg Head Office</h2><address className="mt-3 max-w-[310px] text-sm not-italic leading-relaxed text-[#d2d5d7]">{address}</address><a className="inline-flex min-h-11 items-center gap-2 text-sm hover:underline" href={tel}><Icon name="phone" size={16}/> {phone}</a><p className="flex items-center gap-2 text-sm text-[#d2d5d7]"><Icon name="time" size={16}/> Mon–Fri: 08:00 – 17:00</p></div>
    </div>
    <div className={`${frame} flex flex-wrap items-center justify-between gap-x-4 border-t border-white/20 py-3 text-sm text-[#d2d5d7]`}><p>© {new Date().getFullYear()} Waterfalls Group (Pty) Ltd. All rights reserved.</p><a className="inline-flex min-h-11 items-center gap-2 hover:text-white hover:underline" href="#top">Back to top <span className="rotate-180"><Icon name="down" size={16}/></span></a></div>
  </footer>
}

export default function App() {
  const [type, setType] = useState('')
  return <div id="top">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-4">Skip to main content</a>
    <Header onPartner={() => setType(enquiryTypes[1])}/>
    <main id="main">
      <Hero onSupply={() => setType(enquiryTypes[0])}/>
      <Operations/>
      <About/>
      <Location/>
      <Enquire type={type} setType={setType}/>
    </main>
    <Footer/>
  </div>
}
