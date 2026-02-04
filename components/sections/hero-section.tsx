import Link from "next/link"
import { Button } from '@/components/ui/button'
import { ArrowLeft, Zap } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-right space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">جودة عالية معتمدة ISO</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance">
              مركز النجم
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary to-secondary">
                لصناعة الكابلات
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-pretty">
              من المراكز الصناعية الرائدة في صناعة وتلبيس الكابلات والأسلاك الكهربائية في مدينة حلب.
              نتميز بجودة منتجاتنا العالية ومطابقتها للمعايير الصناعية.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/products">
                <Button size="lg" className="text-lg px-8 h-14 rounded-xl w-full sm:w-auto">
                  استكشف منتجاتنا
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 rounded-xl bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 w-full sm:w-auto">
                  اتصل بنا
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center lg:text-right">
                <div className="text-3xl md:text-4xl font-bold text-white">25+</div>
                <div className="text-sm text-gray-400">سنوات خبرة</div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl md:text-4xl font-bold text-white">1000+</div>
                <div className="text-sm text-gray-400">عميل راضي</div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-3xl md:text-4xl font-bold text-white">ISO</div>
                <div className="text-sm text-gray-400">شهادة جودة</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 backdrop-blur-sm bg-white/5 shadow-2xl">
              <Image
                src="/images/hero-electrical-cables.jpg"
                alt="كابلات وأسلاك كهربائية ملونة عالية الجودة"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card/90 backdrop-blur-md border border-border rounded-2xl p-6 shadow-2xl max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-primary"
                  >
                    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">الموقع</div>
                  <div className="text-xs text-muted-foreground">حلب الحديثة، سوريا</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
