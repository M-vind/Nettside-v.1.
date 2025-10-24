export default function MedvindScoutLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-slate-900" />
            <span className="font-semibold tracking-tight">Medvind Scout</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#listings" className="hover:text-slate-600">Marketplace</a>
            <a href="#partners" className="hover:text-slate-600">Partnere</a>
            <a href="#brokers" className="hover:text-slate-600">Meklere</a>
            <a href="#calculators" className="hover:text-slate-600">Kalkulatorer</a>
            <a href="#pricing" className="hover:text-slate-600">Priser</a>
            <a href="#faq" className="hover:text-slate-600">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="hidden sm:inline-flex rounded-2xl border px-4 py-2 text-sm hover:bg-slate-50">Logg inn</button>
            <button className="rounded-2xl bg-slate-900 text-white px-4 py-2 text-sm hover:bg-slate-800">Kom i gang</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-100 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Den enkleste måten å <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500">kjøpe og selge bedrifter</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Et norsk marked for SMB-transaksjoner med smarte søk, signaler fra Brønnøysund, og verdivurdering drevet av multipler.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-slate-900 text-white px-5 py-3 hover:bg-slate-800">Se lister</button>
              <button className="rounded-2xl border px-5 py-3 hover:bg-slate-50">Legg ut virksomhet</button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <Stat value="40K+" label="Aktive lister"/>
              <Stat value="34K+" label="Matcher Køper↔Mekler"/>
              <Stat value="100+" label="Partner-meklere"/>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 blur-3xl opacity-30 bg-gradient-to-tr from-slate-200 to-slate-400 rounded-[40px]" />
            <div className="border rounded-3xl p-4 shadow-sm bg-white">
              <div className="flex items-center gap-3">
                <input placeholder="Søk etter bransje, sted, orgnr..." className="flex-1 rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300"/>
                <button className="rounded-xl px-4 py-3 bg-slate-900 text-white hover:bg-slate-800">Søk</button>
              </div>
              <div className="mt-4 text-sm text-slate-600">Eksempler: "Kafe Trondheim", "Bakeri Oslo", "561234789"</div>
              <div className="mt-6 grid gap-3">
                <ListingCard title="Kafé i sentrum" meta="Oslo • 7 MNOK omsetning" tag="Off-market signal" />
                <ListingCard title="Pizzeria" meta="Trondheim • 4 MNOK omsetning" tag="Ny" />
                <ListingCard title="HMS konsulent" meta="Bergen • 3 MNOK omsetning" tag="Broker" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section id="listings" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle kicker="Marketplace" title="Oppdag virksomheter for salg" subtitle="Filtrer på bransje, region, omsetning, kontantstrøm og eierskapsform."/>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({length:6}).map((_,i)=> (
            <ListingCard key={i} title={`Bedrift #${i+1}`} meta="By • Omsetning • EBITDA" tag={i%3===0?"Off-market":"Broker"}/>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button className="rounded-2xl border px-5 py-3 hover:bg-slate-50">Se alle</button>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" className="bg-white border-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <SectionTitle kicker="Partnere" title="Finansiering, rådgivere og verktøy" subtitle="Koble på banker, advokater, revisorer og due diligence-verktøy."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Bank','Advokat','Revisor','Teknologi'].map((s,i)=> (
              <div key={i} className="rounded-2xl border p-6 shadow-sm bg-gradient-to-b from-white to-slate-50">
                <div className="h-10 w-10 rounded-xl bg-slate-900 mb-4"/>
                <h3 className="font-semibold">{s}</h3>
                <p className="text-sm text-slate-600 mt-2">Plass for partnerbeskrivelse og CTA.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BROKERS */}
      <section id="brokers" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle kicker="For meglere" title="Publiser raskere. Match bedre." subtitle="Verktøy for listing, NDA, datarom og interessentliste."/>
        <div className="rounded-3xl border p-8 bg-white shadow-sm grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {[
              ['Smart import','Last opp PDF/Excel og generer listingutkast'],
              ['NDA & interessenter','E-signering, automatisk oppfølging'],
              ['Data Vault','Sikkert datarom med rolletilgang'],
              ['Kampanjer','Distribusjon til relevante køpere']
            ].map(([t,d],i)=> (
              <div key={i} className="rounded-2xl border p-6 bg-gradient-to-b from-white to-slate-50">
                <h4 className="font-semibold">{t}</h4>
                <p className="text-sm text-slate-600 mt-2">{d}</p>
              </div>
            ))}
          </div>
          <div className="border rounded-2xl p-6 bg-slate-50">
            <h4 className="font-semibold">Bli partner</h4>
            <p className="text-sm text-slate-600 mt-2">Få tilgang til trafikk, verktøy og synlighet.</p>
            <form className="mt-4 grid gap-3">
              <input placeholder="Firma" className="rounded-xl border px-3 py-2"/>
              <input placeholder="E-post" className="rounded-xl border px-3 py-2"/>
              <button className="rounded-xl bg-slate-900 text-white px-4 py-2">Send</button>
            </form>
          </div>
        </div>
      </section>

      {/* CALCULATORS */}
      <section id="calculators" className="bg-white border-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <SectionTitle kicker="Kalkulatorer" title="Verdivurdering og finansiering" subtitle="Bransjemultipler, gjeldsbetjening, arbeidskapital og LBO-scenarier."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['EV/EBITDA-multipler','Gjeldsbetjening','Arbeidskapital','LBO-simulering','Break-even','Avkastning'].map((k,i)=> (
              <div key={i} className="rounded-2xl border p-6 shadow-sm bg-gradient-to-b from-white to-slate-50">
                <h4 className="font-semibold">{k}</h4>
                <p className="text-sm text-slate-600 mt-2">Demo-modul (kobles mot API senere).</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionTitle kicker="Priser" title="Enkel og forutsigbar" subtitle="Gratis for køpere. Rimelig for selgere og meglere."/>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ['Køper', '0,- / mnd', ['Lagre favoritter','E-postvarsler','Kalkulatorer (grunnpakke)']],
            ['Selger', '2 490,- / mnd', ['Lister + profil','Interessentliste','Grunnleggende Data Vault']],
            ['Megler', 'Fra 4 990,- / mnd', ['Bulk-import','NDA + E-sign','Datarom & rapporter']]
          ].map(([name, price, features], idx)=> (
            <div key={idx} className="rounded-3xl border p-8 bg-white shadow-sm flex flex-col">
              <h3 className="font-semibold text-lg">{name}</h3>
              <div className="text-3xl font-bold mt-2">{price}</div>
              <ul className="mt-4 text-sm text-slate-600 space-y-2 list-disc list-inside">
                {(features as string[]).map((f,i)=> <li key={i}>{f}</li>)}
              </ul>
              <button className="mt-6 rounded-xl bg-slate-900 text-white px-4 py-2 hover:bg-slate-800">Velg</button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white border-t">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <SectionTitle kicker="FAQ" title="Ofte stilte spørsmål" subtitle="Kort og konkret om plattformen."/>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              ['Hvor kommer data fra?', 'Offentlige registre (Brønnøysund, SSB) og brukerinnhold. Vi respekterer robots.txt og vilkår.'],
              ['Støtter dere off-market?', 'Ja, vi viser signaler (eierbytter, styreendringer, regnskap) og verktøy for direkte outreach.'],
              ['Hvordan fungerer datarom?', 'Rollebasert tilgang, NDA, sporbar deling og vannmerking.'],
              ['Kan jeg eksportere data?', 'CSV/Excel for lister du selv har laget eller fått tilgang til.']
            ].map(([q,a],i)=> (
              <div key={i} className="rounded-2xl border p-6 bg-gradient-to-b from-white to-slate-50">
                <h4 className="font-semibold">{q}</h4>
                <p className="text-sm text-slate-600 mt-2">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-slate-500">© {new Date().getFullYear()} Medvind Scout · Alle rettigheter forbeholdt</footer>
    </div>
  );
}

function SectionTitle({kicker, title, subtitle}:{kicker:string,title:string,subtitle:string}){
  return (
    <div className="max-w-3xl mx-auto text-center mb-10">
      <div className="text-xs uppercase tracking-widest text-slate-500">{kicker}</div>
      <h2 className="text-2xl sm:text-3xl font-bold mt-2">{title}</h2>
      <p className="text-slate-600 mt-3">{subtitle}</p>
    </div>
  );
}

function Stat({value,label}:{value:string,label:string}){
  return (
    <div className="rounded-2xl border p-5 bg-white shadow-sm">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  );
}

function ListingCard({title, meta, tag}:{title:string, meta:string, tag:string}){
  return (
    <div className="rounded-2xl border p-5 bg-white shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold truncate">{title}</h3>
        <span className="text-[10px] px-2 py-1 rounded-full bg-slate-100 border text-slate-600">{tag}</span>
      </div>
      <p className="text-sm text-slate-600">{meta}</p>
      <button className="mt-2 self-start rounded-xl border px-3 py-2 text-sm hover:bg-slate-50">Se mer</button>
    </div>
  );
}
