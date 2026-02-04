import { FloatingNavbar } from '@/components/floating-navbar'
import { PlasmaBackground } from '@/components/plasma-background'
import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { ServicesSection } from '@/components/sections/services-section'
import { ProductsSection } from '@/components/sections/products-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <PlasmaBackground />
      <FloatingNavbar />
      
      <div className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProductsSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
