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
      <SiteHeader />
      <main id="main">
        <Hero />
        <nav aria-label="Portfolio resources" className="flex flex-wrap justify-center gap-x-8 gap-y-2 bg-forest px-4 py-4 text-forest-foreground">
          <a className="py-3 underline underline-offset-4" href="/photography.html">Photography</a>
          <a className="py-3 underline underline-offset-4" href="/blog.html">Marketing blog</a>
          <a className="py-3 underline underline-offset-4" href="/Haider-Ghazala.pdf" download>Download résumé</a>
          <a className="py-3 underline underline-offset-4" lang="ar" href="/ar.html">العربية</a>
        </nav>
        <About />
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
