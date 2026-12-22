import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Education } from '@/components/education'
import { FeaturedWork } from '@/components/featured-work'
import { Hero } from '@/components/hero'
import { SiteHeader } from '@/components/site-header'
import { Skills } from '@/components/skills'
import { SupportingProjects } from '@/components/supporting-projects'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ember focus:px-4 focus:py-2 focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'ProfilePage', url: 'https://www.ghazalas.com/',
        mainEntity: {
          '@type': 'Person', name: 'Haider Ghazala', url: 'https://www.ghazalas.com/',
          sameAs: ['https://www.linkedin.com/in/hdrghazala/'], knowsLanguage: ['Arabic','English'],
          alumniOf: ['Arizona State University','University of Baghdad'].map(name => ({'@type':'CollegeOrUniversity',name})),
          knowsAbout: ['Bilingual communications','Local SEO','Publication design','Digital marketing']
        }
      })}} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <nav aria-label="Portfolio resources" className="flex flex-wrap justify-center gap-x-8 gap-y-1 bg-forest px-4 py-3 text-sm text-forest-foreground">
          <a className="py-3 hover:underline" href="/photography.html">Photography</a>
          <a className="py-3 hover:underline" href="/blog.html">Marketing blog</a>
          <a className="py-3 hover:underline" href="https://www.credential.net/profile/haiderghazala712282/wallet">View credentials</a>
        </nav>
        <section aria-labelledby="brands" className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
          <h2 id="brands" className="mb-7 text-center text-xs font-semibold uppercase tracking-[.18em] text-ember-ink">Organizations I’ve worked with</h2>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {[
              ['Visible Owl','LinkedIn strategy','font-sans font-bold tracking-tight','Visible Owl'],
              ['Coffee & π','Website & local SEO','font-serif italic','Coffee & π'],
              ['UWC Iraq','Scholarship outreach','font-sans font-black tracking-tight','UWC'],
              ['Mercy Hands','Bilingual publishing','font-serif font-medium','Women & Agriculture'],
              ['World Medicine','Packaging design','font-sans font-bold uppercase text-[.75em]','World Medicine'],
              ['Seventh Sense','Journalism & video','font-serif font-semibold','Seventh Sense Art & Media Productions']
            ].map(([name,role,style,target])=>(
              <a key={name} href={'#'+target.toLowerCase().replace(/[^a-z]+/g,'-')} className="group flex min-h-32 flex-col items-center justify-center gap-2 bg-background px-2 py-6 text-center text-primary transition-colors hover:bg-muted focus-visible:outline-offset-[-4px] md:min-h-40">
                <span className="text-xl leading-tight md:text-3xl"><span className={style}>{name}</span></span>
                <span className="text-xs text-muted-foreground group-hover:underline md:text-sm">{role}</span>
              </a>
            ))}
          </div>
        </section>
        <About />
        <section aria-label="Selected achievements" className="bg-forest text-forest-foreground">
          <dl className="mx-auto grid max-w-6xl gap-9 px-5 py-12 md:grid-cols-3 md:px-8">
            {[
              ['24', 'Newsletter editions', 'Women & Agriculture · 12 in Arabic and 12 in English'],
              ['20+', 'Packaging and print materials', 'World Medicine · Pharmaceutical packaging, labels and leaflets'],
              ['2', 'Bachelor’s degrees', 'Journalism in Baghdad and business communication at Arizona State'],
            ].map(([value, label, context]) => (
              <div key={label} className="flex flex-col border-l border-ember/60 pl-5">
                <dt className="mt-2 font-semibold">{label}</dt>
                <dd className="order-first font-serif text-5xl text-ember">{value}</dd>
                <dd className="mt-2 text-sm leading-relaxed text-forest-foreground/80">{context}</dd>
              </div>
            ))}
          </dl>
        </section>
        <FeaturedWork />
        <SupportingProjects />
        <Skills />
        <Education />
      </main>
      <footer>
        <Contact />
      </footer>
    </>
  )
}
