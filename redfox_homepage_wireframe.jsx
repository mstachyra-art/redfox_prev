export default function RedFoxWebsiteVisualPack() {
  const pageLabel = (title: string, subtitle: string) => (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <div className="text-xs uppercase tracking-[0.24em] text-[#8a7269]">Restomod-inspired direction</div>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#1f1715]">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-[#6f5b54]">{subtitle}</p>
      </div>
      <div className="rounded-full border border-[#d7c9bc] bg-[#fffaf5] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#8a7269]">
        Premium editorial layout
      </div>
    </div>
  );

  const siteHeader = (active: string) => (
    <>
      <div className="mb-4 rounded-full border border-[#d7c9bc] bg-[#fffaf5]/80 px-4 py-2 text-center text-xs tracking-[0.22em] text-[#8a7269] uppercase">
        Classic Defender Rebuilds • Built in Poland • New Foundations • Practical Coachbuilding
      </div>
      <header className="mb-6 flex items-center justify-between rounded-[28px] border border-[#d7c9bc] bg-[#fffaf5] px-6 py-4 shadow-sm">
        <div>
          <div className="text-lg font-bold tracking-tight text-[#1f1715]">
            <span className="text-[#b55239]">RED</span>FOX
          </div>
          <div className="text-xs uppercase tracking-[0.25em] text-[#8a7269]">Defender Project</div>
        </div>
        <nav className="hidden gap-6 text-sm md:flex">
          {['Home', 'About', 'Build Process', 'Styles', 'Projects', 'FAQ', 'Contact'].map((item) => (
            <span key={item} className={item === active ? 'font-semibold text-[#b55239]' : 'text-[#8a7269]'}>
              {item}
            </span>
          ))}
        </nav>
        <button className="rounded-full bg-[#b55239] px-5 py-3 text-sm font-medium text-[#fff7f2]">
          Start your project
        </button>
      </header>
    </>
  );

  const block = (title: string, text: string, dark = false) => (
    <div className={`rounded-[28px] border border-[#d7c9bc] p-6 shadow-sm ${dark ? 'bg-[#2a1615] text-[#fff7f2]' : 'bg-[#fffaf5]'}`}>
      <div className={`text-xs uppercase tracking-[0.22em] ${dark ? 'text-[#c9b2a6]' : 'text-[#8a7269]'}`}>Section</div>
      <h3 className="mt-3 text-2xl font-bold">{title}</h3>
      <p className={`mt-4 text-sm leading-7 ${dark ? 'text-[#c9b2a6]' : 'text-[#6f5b54]'}`}>{text}</p>
    </div>
  );

  const imageCard = (title: string, subtitle: string, dark = false) => (
    <div className={`rounded-[30px] border border-[#d7c9bc] p-5 shadow-sm ${dark ? 'bg-[#2a1615] text-[#fff7f2]' : 'bg-[#fffaf5]'}`}>
      <div className={`h-48 rounded-[24px] border border-dashed ${dark ? 'border-[#d56a4a]/30 bg-[#d56a4a]/10' : 'border-[#d7c9bc] bg-[#f1e6dd]'}`} />
      <h3 className="mt-4 text-xl font-bold">{title}</h3>
      <p className={`mt-2 text-sm leading-7 ${dark ? 'text-[#c9b2a6]' : 'text-[#6f5b54]'}`}>{subtitle}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f1eb] text-[#1f1715]">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-8 rounded-[32px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm">
          <h1 className="text-3xl font-bold tracking-tight">RedFox Defender Project — refined page pack</h1>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#6f5b54]">
            This version is intentionally more premium and more aligned with the best restomod websites: stronger hero sections, more editorial spacing,
            project-led selling, clearer build philosophy, fewer boxy UI elements and more room for photography to carry the brand.
          </p>
        </div>

        {/* HOME */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Homepage', 'Home should feel closer to a premium automotive editorial landing page: strong statement, strong image, clear path into projects and process.')}
          {siteHeader('Home')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-7">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Classic Defender, rebuilt properly</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Built from better foundations.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">
                New chassis. New body. Rebuilt mechanical base. A classic Land Rover Defender shaped around real use, long-term ownership and honest craftsmanship.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="rounded-full bg-[#b55239] px-6 py-3 text-sm font-medium text-[#fff7f2]">Start your project</button>
                <button className="rounded-full border border-[#d7c9bc] px-6 py-3 text-sm font-medium text-[#1f1715]">View projects</button>
              </div>
              <div className="mt-12 grid gap-4 md:grid-cols-3">
                {['New chassis','New body','Rebuilt base'].map((item, idx)=><div key={item} className="rounded-[24px] bg-[#f1e6dd] p-5"><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">0{idx+1}</div><div className="mt-2 font-semibold">{item}</div></div>)}
              </div>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-gradient-to-br from-[#5c241f] via-[#3b1a18] to-[#170c0c] p-6 text-[#fff7f2] shadow-sm lg:col-span-5">
              <div className="flex h-full min-h-[520px] flex-col justify-between rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Signature image</div>
                  <div className="mt-4 h-[320px] rounded-[26px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                  <div className="mt-5 text-xl font-bold">Hero photography carries the first impression</div>
                  <p className="mt-2 text-sm leading-7 text-[#c9b2a6]">A full-size Defender image, workshop close-up, or one cinematic angle of the vehicle should dominate this area.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[22px] bg-[#d56a4a]/10 p-4"><div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Built in</div><div className="mt-2 text-xl font-semibold">Poland</div></div>
                  <div className="rounded-[22px] bg-[#d56a4a]/10 p-4"><div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Focus</div><div className="mt-2 text-xl font-semibold">Classic Defender</div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Manifesto</div>
              <h2 className="mt-3 text-3xl font-bold">Not patched. Rebuilt.</h2>
              <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">Short philosophy block. This is where the brand clearly states why its approach is different from endless traditional restoration.</p>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-8">
              <div className="flex items-end justify-between gap-4"><div><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">How it works</div><h2 className="mt-2 text-3xl font-bold">A process you can understand in one glance.</h2></div><div className="text-sm text-[#8a7269]">Clear, not technical overload</div></div>
              <div className="mt-6 grid gap-4 md:grid-cols-5">
                {['Chassis','Body','Mechanical','Refinement','Final build'].map((item, idx)=><div key={item} className={`rounded-[24px] p-5 ${idx===0?'bg-[#3b1a18] text-[#fff7f2]':'bg-[#f1e6dd]'}`}><div className={`text-xs uppercase tracking-[0.22em] ${idx===0?'text-[#c9b2a6]':'text-[#8a7269]'}`}>0{idx+1}</div><div className="mt-3 font-semibold">{item}</div></div>)}
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-[36px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4"><div><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Styles</div><h2 className="mt-2 text-3xl font-bold">Three ways to interpret the same icon.</h2></div><div className="text-sm text-[#8a7269]">Urban / Overland / Heritage</div></div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {imageCard('Urban','Cleaner, sharper, more road-oriented.')} {imageCard('Overland','Built for expedition use and terrain.','true' as any)} {imageCard('Heritage','Closer to the original Defender spirit.')}
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-8">
              <div className="flex items-end justify-between gap-4"><div><div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Selected builds</div><h2 className="mt-2 text-3xl font-bold">Projects should do most of the convincing.</h2></div><div className="text-sm text-[#c9b2a6]">Visual-first grid</div></div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[1,2,3].map((i)=><div key={i} className="rounded-[26px] bg-[#d56a4a]/10 p-4"><div className="h-52 rounded-[22px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" /><div className="mt-4 text-xl font-bold">Project {i}</div><div className="mt-1 text-sm text-[#c9b2a6]">Defender 90 / 110 • style</div></div>)}
              </div>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Commission</div>
              <h2 className="mt-2 text-3xl font-bold">Start with a conversation.</h2>
              <p className="mt-4 text-sm leading-7 text-[#6f5b54]">Like most premium restomod sites, the final action should feel like commissioning a project, not filling a generic lead form.</p>
              <div className="mt-6 space-y-3">{['Your name','Email','Country','Project brief'].map((field)=><div key={field} className="rounded-[20px] border border-[#d7c9bc] bg-[#f7efe8] px-4 py-4 text-sm text-[#8a7269]">{field}</div>)}</div>
              <button className="mt-5 w-full rounded-full bg-[#b55239] px-5 py-3 text-sm font-medium text-[#fff7f2]">Talk about your Defender</button>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('About', 'About should feel more like a brand essay with photography and strong positioning, not a long wall of biography.')}
          {siteHeader('About')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-7">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">About RedFox</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">A practical answer to how Defenders should be rebuilt.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6f5b54]">This page should combine philosophy, credibility and point of view. Less corporate history, more conviction.</p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#6f5b54]">Why RedFox exists. What problem it solves. Why the team chooses new foundations over compromise. Why the project is closer to coachbuilding than random restoration.</p>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-gradient-to-br from-[#5c241f] via-[#3b1a18] to-[#170c0c] p-6 text-[#fff7f2] shadow-sm lg:col-span-5">
              <div className="h-full min-h-[500px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Founder / workshop / craftsmanship</div>
                <div className="mt-4 h-[320px] rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                <h3 className="mt-5 text-2xl font-bold">One strong image is more convincing than five weak blocks.</h3>
                <p className="mt-2 text-sm leading-7 text-[#c9b2a6]">This area should carry people, place and craft — not generic stock-like workshop imagery.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {block('Better foundations','A clearer explanation of why new chassis and new body matter more than romanticising old problems.', true)}
            {block('Modern usability','Defender character kept intact, but refined for confidence, comfort and real ownership.')}
            {block('Built around people','Projects shaped around the owner and intended use, not around one fixed specification.')}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-8 shadow-sm lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Our story</div>
              <h2 className="mt-2 text-4xl font-bold">Why this project exists.</h2>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-8 shadow-sm lg:col-span-7">
              <div className="space-y-4 text-base leading-8 text-[#6f5b54]">
                <p>Use this area for a brand essay: Defender as an icon, the problem with tired donor cars, and why RedFox chose to simplify the difficult part of the rebuild.</p>
                <p>This page should feel calm, confident and opinionated — closer to a premium manufacturer narrative than a typical workshop bio.</p>
              </div>
            </div>
          </div>
        </section>

        {/* BUILD PROCESS */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Build Process', 'The process page should look almost like a product page: visual sequence, calm explanations, and only the most useful details.')}
          {siteHeader('Build Process')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-7">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Build Process</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Five stages. One clear logic.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6f5b54]">This page should reassure the client that RedFox has a repeatable method and that the build is not a collection of random workshop tasks.</p>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-5">
              <div className="h-full min-h-[500px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Process image</div>
                <div className="mt-4 h-[320px] rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                <div className="mt-5 text-2xl font-bold">Chassis, body, fitment, assembly.</div>
                <p className="mt-2 text-sm leading-7 text-[#c9b2a6]">One image or short gallery sequence can communicate process faster than long explanation.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-[36px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4"><div><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Sequence</div><h2 className="mt-2 text-3xl font-bold">The build in one line.</h2></div><div className="text-sm text-[#8a7269]">Visual-first process</div></div>
            <div className="mt-6 grid gap-4 md:grid-cols-5">
              {['01 Chassis','02 Body','03 Mechanical','04 Refinement','05 Final spec'].map((item, idx)=><div key={item} className={`rounded-[26px] p-5 ${idx===0?'bg-[#3b1a18] text-[#fff7f2]':'bg-[#f1e6dd]'}`}><div className={`text-xs uppercase tracking-[0.22em] ${idx===0?'text-[#c9b2a6]':'text-[#8a7269]'}`}>Stage</div><div className="mt-3 text-lg font-bold">{item}</div><p className={`mt-3 text-sm leading-7 ${idx===0?'text-[#c9b2a6]':'text-[#6f5b54]'}`}>Short explanation of the step and why it matters.</p></div>)}
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {imageCard('Refinement','Brakes, insulation, usability and everyday confidence.')} 
            <div className="rounded-[30px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm">
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Final direction</div>
              <h3 className="mt-3 text-3xl font-bold">The process ends in a chosen character.</h3>
              <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">From here the user naturally moves into Styles. The site should feel like one continuous story.</p>
              <div className="mt-6 grid gap-3 md:grid-cols-3">{['Urban','Overland','Heritage'].map((item)=><div key={item} className="rounded-[20px] bg-[#d56a4a]/10 p-4 text-center font-medium">{item}</div>)}</div>
            </div>
          </div>
        </section>

        {/* STYLES */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Styles', 'Styles should behave like premium sub-collections: each one distinct, visual and emotionally legible in seconds.')}
          {siteHeader('Styles')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-6">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Styles</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Three distinct build directions.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">Less a parts list, more a visual and emotional decision: how the Defender should feel, look and be used.</p>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-gradient-to-br from-[#5c241f] via-[#3b1a18] to-[#170c0c] p-6 text-[#fff7f2] shadow-sm lg:col-span-6">
              <div className="h-full min-h-[480px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Moodboard / montage</div>
                <div className="mt-4 grid h-[320px] grid-cols-3 gap-3">
                  <div className="rounded-[22px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                  <div className="rounded-[22px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                  <div className="rounded-[22px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                </div>
                <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">This area should show the three directions side by side in one visual rhythm.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {imageCard('Urban','Sharper details, cleaner lines, more contemporary road presence.')} 
            <div className="rounded-[30px] border border-[#d7c9bc] bg-[#2a1615] p-5 text-[#fff7f2] shadow-sm"><div className="h-48 rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" /><h3 className="mt-4 text-xl font-bold">Overland</h3><p className="mt-2 text-sm leading-7 text-[#c9b2a6]">Expedition-first, more functional, more terrain-oriented.</p></div>
            {imageCard('Heritage','Closest to the original silhouette and traditional cues.')}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Which one fits?</div>
              <h2 className="mt-2 text-3xl font-bold">Help the client choose fast.</h2>
              <p className="mt-4 text-sm leading-7 text-[#6f5b54]">A small guide based on road use, expedition intent and classic preference will make this page more useful than decorative.</p>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-8">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Quick comparison</div>
              <div className="mt-5 grid gap-4 md:grid-cols-3">{['Road / city','Travel / off-road','Classic / timeless'].map((item)=><div key={item} className="rounded-[24px] bg-[#f1e6dd] p-5"><h3 className="text-lg font-bold">{item}</h3><p className="mt-3 text-sm leading-7 text-[#6f5b54]">Short recommendation framework.</p></div>)}</div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Projects', 'Projects should be the strongest proof page in the whole site: less talking, more seeing, filtering and clicking deeper.')}
          {siteHeader('Projects')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-5">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Projects</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Real builds. Real credibility.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">Think gallery first, words second. The user should be able to scan many projects quickly and then open the ones that fit their taste.</p>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-7">
              <div className="h-full min-h-[480px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Featured build</div>
                <div className="mt-4 h-[320px] rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                <h3 className="mt-5 text-2xl font-bold">One lead project can anchor the whole page.</h3>
                <p className="mt-2 text-sm leading-7 text-[#c9b2a6]">A flagship Defender can frame the rest of the gallery and set the quality tone immediately.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-[36px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4"><div><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Browse builds</div><h2 className="mt-2 text-3xl font-bold">Project grid with filters.</h2></div><div className="text-sm text-[#8a7269]">90 / 110 / Urban / Overland / Heritage</div></div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[1,2,3,4,5,6].map((i)=><div key={i} className="rounded-[28px] border border-[#d7c9bc] bg-[#f1e6dd] p-4"><div className="h-52 rounded-[22px] border border-dashed border-[#d7c9bc] bg-[#fffaf5]" /><div className="mt-4 text-xl font-bold">Project {i}</div><div className="mt-1 text-sm text-[#8a7269]">Defender 90 / 110 • style</div><p className="mt-3 text-sm leading-7 text-[#6f5b54]">Short project line. Enough to tempt a click, not overload the grid.</p></div>)}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('FAQ', 'FAQ should be quiet, useful and premium — more like a concierge page than a dump of expandable questions.')}
          {siteHeader('FAQ')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-5">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">FAQ</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Useful answers before first contact.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">The client should leave this page clearer, not more confused. Fewer questions, better chosen.</p>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-7">
              <div className="h-full min-h-[480px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Quiet support visual</div>
                <div className="mt-4 h-[320px] rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">A restrained image keeps the page premium without fighting the content.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-8">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Questions</div>
              <div className="mt-4 space-y-3">
                {['What is included in a RedFox build?','Do you rebuild my own Defender or provide a complete vehicle?','What is the difference between Urban, Overland and Heritage?','Can you build Defender 90 and 110?','How does the project start?'].map((q, i)=><div key={q} className={`rounded-[24px] border p-5 ${i===0?'border-[#3b1a18] bg-[#3b1a18] text-[#fff7f2]':'border-[#d7c9bc] bg-[#f7efe8]'}`}><div className="flex items-center justify-between gap-4"><div className="font-semibold">{q}</div><div className="text-sm">+</div></div>{i===0 && <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">Show one open answer as an example and keep the rest closed for clarity.</p>}</div>)}
              </div>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm lg:col-span-4">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Still unsure?</div>
              <h2 className="mt-2 text-3xl font-bold">Move into a conversation.</h2>
              <p className="mt-4 text-sm leading-7 text-[#6f5b54]">Keep a simple side path into contact, so the page supports conversion instead of trapping the user in reading mode.</p>
              <button className="mt-6 rounded-full bg-[#b55239] px-5 py-3 text-sm font-medium text-[#fff7f2]">Ask about your Defender</button>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Contact', 'Contact should feel like commissioning a project with a specialist, not submitting a generic website inquiry.')}
          {siteHeader('Contact')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-5">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Contact</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">Start with your vision.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">The page should make it easy to start a serious discussion: what the client wants, how the car will be used, and which direction fits.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] bg-[#f1e6dd] p-4"><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Email</div><div className="mt-2 font-semibold">hello@redfox...</div></div>
                <div className="rounded-[22px] bg-[#f1e6dd] p-4"><div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Location</div><div className="mt-2 font-semibold">Poland</div></div>
              </div>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-7">
              <div className="rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Project inquiry</div>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {['Name','Email','Country','Model','Preferred direction','Project outline'].map((field)=><div key={field} className={`rounded-[20px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 px-4 py-4 text-sm text-[#c9b2a6] ${field==='Project outline'?'md:col-span-2':''}`}>{field}</div>)}
                </div>
                <button className="mt-5 rounded-full bg-[#b55239] px-6 py-3 text-sm font-medium text-[#fff7f2]">Talk about your Defender</button>
              </div>
            </div>
          </div>
        </section>

        {/* PACK ONE */}
        <section className="mb-16 rounded-[42px] border border-[#d7c9bc] p-4">
          {pageLabel('Pack One – Body', 'This page should feel like a premium product page inside the RedFox world: clear, controlled and practical. It explains what Pack One is, what it includes and why it simplifies the most difficult part of a Defender rebuild.')}
          {siteHeader('Contact')}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#fffaf5] p-10 shadow-sm lg:col-span-6">
              <div className="mb-4 inline-flex rounded-full border border-[#d7c9bc] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[#8a7269]">Pack One</div>
              <h1 className="max-w-3xl text-5xl font-bold leading-[1.02] md:text-7xl">The body and chassis foundation, prepared properly.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#6f5b54]">
                Pack One is the RedFox approach to simplifying the hardest, most time-consuming and most unpredictable part of a classic Defender rebuild.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[#6f5b54]">
                Instead of starting with corrosion, poor fitment and endless bodywork repair, the project starts from a new structural base prepared with the right process and quality control.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="rounded-full bg-[#b55239] px-6 py-3 text-sm font-medium text-[#fff7f2]">Ask about Pack One</button>
                <button className="rounded-full border border-[#d7c9bc] px-6 py-3 text-sm font-medium text-[#1f1715]">See full build process</button>
              </div>
            </div>
            <div className="rounded-[40px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm lg:col-span-6">
              <div className="h-full min-h-[500px] rounded-[30px] border border-[#d56a4a]/20 bg-[#d56a4a]/10 p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Product visual</div>
                <div className="mt-4 h-[320px] rounded-[24px] border border-dashed border-[#d56a4a]/30 bg-[#d56a4a]/10" />
                <h3 className="mt-5 text-2xl font-bold">Body-on-chassis hero visual</h3>
                <p className="mt-2 text-sm leading-7 text-[#c9b2a6]">
                  This area should show Pack One as a product: body mounted on a new chassis, clean workshop presentation, close-up of fitment or a controlled studio-style angle.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {block('What it solves','Pack One removes the most frustrating phase of a Defender rebuild: weak body structure, corrosion, poor alignment and unpredictable bodywork costs.', true)}
            {block('What it gives you','A proper starting point for a full project: new structure, prepared body and a cleaner, more controlled build path.')}
            {block('Who it is for','Owners with tired donor vehicles, workshops that want a better base and clients who want to build a Defender properly from the start.')}
          </div>

          <div className="mt-6 rounded-[36px] border border-[#d7c9bc] bg-[#fffaf5] p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">What is included</div>
                <h2 className="mt-2 text-3xl font-bold">A clear foundation, not a vague promise.</h2>
              </div>
              <div className="text-sm text-[#8a7269]">Product page logic</div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              <div className="rounded-[24px] bg-[#f1e6dd] p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">01</div>
                <div className="mt-3 text-lg font-bold">New chassis</div>
                <p className="mt-3 text-sm leading-7 text-[#6f5b54]">The structural starting point for geometry, strength and durability.</p>
              </div>
              <div className="rounded-[24px] bg-[#f1e6dd] p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">02</div>
                <div className="mt-3 text-lg font-bold">New body</div>
                <p className="mt-3 text-sm leading-7 text-[#6f5b54]">A new body prepared as the core of the future build.</p>
              </div>
              <div className="rounded-[24px] bg-[#f1e6dd] p-5">
                <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">03</div>
                <div className="mt-3 text-lg font-bold">Preparation & fitment</div>
                <p className="mt-3 text-sm leading-7 text-[#6f5b54]">Hand-fitting, alignment and controlled preparation before final build-out.</p>
              </div>
              <div className="rounded-[24px] bg-[#3b1a18] p-5 text-[#fff7f2]">
                <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">04</div>
                <div className="mt-3 text-lg font-bold">Base for the full project</div>
                <p className="mt-3 text-sm leading-7 text-[#c9b2a6]">Pack One is the beginning of a better rebuild, not the end of the story.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-8 shadow-sm lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.22em] text-[#8a7269]">Why it matters</div>
              <h2 className="mt-2 text-4xl font-bold">Most rebuild problems begin before the rebuild really begins.</h2>
            </div>
            <div className="rounded-[34px] border border-[#d7c9bc] bg-[#fffaf5] p-8 shadow-sm lg:col-span-7">
              <div className="space-y-4 text-base leading-8 text-[#6f5b54]">
                <p>
                  Many Defender projects lose time and money before any real progress is made — because the starting point is already compromised.
                </p>
                <p>
                  Pack One changes that logic. It gives the build a cleaner beginning, with less uncertainty around body condition, fitment and structural integrity.
                </p>
                <p>
                  The value of the product is not only in the parts themselves, but in the time, predictability and quality it protects.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {imageCard('Who buys Pack One?','Clients rebuilding tired Defenders, workshops wanting a stronger starting point, and owners planning a long-term project.')} 
            <div className="rounded-[30px] border border-[#d7c9bc] bg-[#2a1615] p-6 text-[#fff7f2] shadow-sm">
              <div className="text-xs uppercase tracking-[0.22em] text-[#c9b2a6]">Next step</div>
              <h3 className="mt-3 text-3xl font-bold">Start with the base. Build the rest properly.</h3>
              <p className="mt-4 text-sm leading-7 text-[#c9b2a6]">
                This section should guide the user either into a conversation about Pack One specifically, or into a broader RedFox build discussion.
              </p>
              <div className="mt-6 space-y-3">
                {['Ask about Pack One availability','Talk about your Defender project','See how Pack One fits into a full build'].map((item)=><div key={item} className="rounded-[20px] bg-[#d56a4a]/10 p-4 text-sm">{item}</div>)}
              </div>
              <button className="mt-5 rounded-full bg-[#b55239] px-6 py-3 text-sm font-medium text-[#fff7f2]">Contact RedFox</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
