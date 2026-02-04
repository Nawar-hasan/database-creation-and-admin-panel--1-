import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'الكابلات',
    description: 'كابلات كهربائية عالية الجودة بألوان متعددة، مطابقة لمعايير ISO الدولية',
    image: '/images/product-cables-colorful.jpg',
    colors: ['أحمر', 'أزرق', 'أصفر', 'أخضر'],
  },
  {
    id: 2,
    name: 'الأسلاك الكهربائية',
    description: 'أسلاك كهربائية متينة بمقاسات مختلفة، تصنيع محلي بجودة عالمية',
    image: '/images/product-wires-bundle.jpg',
    colors: ['متعدد الألوان'],
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 text-primary"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span className="text-sm font-medium text-primary">منتجاتنا</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            منتجات عالية الجودة
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            تصنيع جميع أنواع الكابلات الكهربائية بأعلى معايير الجودة
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {products.map((product) => (
            <Card
              key={product.id}
              className="backdrop-blur-md bg-card/80 border-border/50 overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-muted">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3 text-balance">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4 text-pretty">
                  {product.description}
                </p>

                {/* Colors */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.colors.map((color, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {color}
                    </span>
                  ))}
                </div>

                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent">
                  عرض التفاصيل
                  <ArrowLeft className="mr-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Card */}
        <Card className="backdrop-blur-md bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/30 p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4 text-balance">
            هل تبحث عن منتج محدد؟
          </h3>
          <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto text-pretty">
            نقدم خدمة تخصيص الطلبات حسب احتياجاتك الخاصة
          </p>
          <Link href="#contact">
            <Button size="lg" className="text-lg px-8 h-14 rounded-xl">
              تواصل معنا الآن
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
          </Link>
        </Card>
      </div>
    </section>
  )
}
