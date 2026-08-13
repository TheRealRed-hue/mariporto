import { SiteNav } from '@/components/portfolio/site-nav'
import { FloatingDecor } from '@/components/portfolio/decorations'
import { HeroSection } from '@/components/portfolio/hero-section'
import { AboutSection } from '@/components/portfolio/about-section'
import { RulesSection } from '@/components/portfolio/rules-section'
import { SonariaSection } from '@/components/portfolio/sonaria-section'
import { ServicesSection } from '@/components/portfolio/services-section'
import { GallerySection } from '@/components/portfolio/gallery-section'
import { SiteFooter } from '@/components/portfolio/site-footer'

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <FloatingDecor />
      <SiteNav />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <RulesSection />
        <SonariaSection />
        <ServicesSection />
        <GallerySection />
      </main>
      <SiteFooter />
    </div>
  )
}
