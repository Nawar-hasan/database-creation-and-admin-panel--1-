import { FloatingNavbar } from '@/components/floating-navbar'
import { PlasmaBackground } from '@/components/plasma-background'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Filter } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const allProducts = [
  {
    id: 1,
    name: 'كابلات كهربائية 1.5mm',
    category: 'كابلات',
    description: 'كابلات كهربائية عالية الجودة مقاس 1.5mm، مطابقة لمعايير ISO',
    image: '/images/product-cables-colorful.jpg',
    colors: ['أحمر', 'أزرق', 'أصفر', 'أخضر'],
    specs: ['مقاس: 1.5mm', 'طول: 100م', 'جودة: ISO'],
  },
  {
    id: 2,
    name: 'كابلات كهربائية 2.5mm',
    category: 'كابلات',
    description: 'كابلات كهربائية مقاس 2.5mm للاستخدامات الثقيلة',
    image: '/images/product-cables-colorful.jpg',
    colors: ['أحمر', 'أزرق', 'أسود'],
    specs: ['مقاس: 2.5mm', 'طول: 100م', 'جودة: ISO'],
  },
  {
    id: 3,
    name: 'أسلاك كهربائية متعددة الألوان',
    category: 'أسلاك',
    description: 'أسلاك كهربائية بألوان متعددة، مثالية للتركيبات المنزلية',
    image: '/images/product-wires-bundle.jpg',
    colors: ['متعدد الألوان'],
    specs: ['مقاسات متنوعة', 'طول: 100م', 'نحاس نقي'],
  },
  {
    id: 4,
    name: 'أسلاك كهربائية صناعية',
    category: 'أسلاك',
    description: 'أسلاك كهربائية للاستخدامات الصناعية والتجارية',
    image: '/images/product-wires-bundle.jpg',
    colors: ['أحمر', 'أزرق', 'أصفر'],
    specs: ['مقاسات كبيرة', 'مقاومة عالية', 'جودة صناعية'],
  },
]

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen">
      <PlasmaBackground />
      <FloatingNavbar />
      
      <div className="relative z-10 pt-32 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6">
              <Filter className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">جميع المنتجات</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
              منتجاتنا
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              استكشف مجموعة واسعة من الكابلات والأسلاك الكهربائية عالية الجودة
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {allProducts.map((product) => (
              <Card
                key={product.id}
                className="backdrop-blur-md bg-card/80 border-border/50 overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 backdrop-blur-sm">
                      {product.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 text-balance">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">
                    {product.description}
                  </p>

                  {/* Specs */}
                  <div className="space-y-2 mb-4">
                    {product.specs.map((spec, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {spec}
                      </div>
                    ))}
                  </div>

                  {/* Colors */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.colors.map((color, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 rounded-md text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20"
                      >
                        {color}
                      </span>
                    ))}
                  </div>

                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    طلب المنتج
                    <ArrowLeft className="mr-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <Card className="backdrop-blur-md bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/30 p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
              لم تجد ما تبحث عنه؟
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto text-pretty">
              نقدم خدمة تخصيص الطلبات حسب المقاسات والمواصفات التي تحتاجها
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contact">
                <Button size="lg" className="text-lg px-8 h-14 rounded-xl">
                  تواصل معنا
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 rounded-xl bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                  العودة للرئيسية
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </main>
  )
}
