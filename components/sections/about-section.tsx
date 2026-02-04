import { CheckCircle2, Award, Wrench } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            من نحن
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            مركز النجم من المراكز الصناعية الرائدة في صناعة وتلبيس الكابلات والأسلاك الكهربائية
          </p>
        </div>

        {/* Main Content Card */}
        <Card className="backdrop-blur-md bg-card/80 border-border/50 p-8 md:p-12 mb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground text-balance">
                خبرة تمتد لسنوات في صناعة الكابلات الكهربائية
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                مركز النجم من المراكز الصناعية الرائدة في صناعة وتلبيس الكابلات والأسلاك الكهربائية في مدينة حلب.
                يتميز بجودة منتجاته العالية (ISO) ومطابقتها للمعايير الصناعية، مع التزام تام بالدقة والسرعة في التنفيذ.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-foreground">منتجات عالية الجودة مطابقة لمعايير ISO</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-foreground">التزام بالدقة والسرعة في التنفيذ</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-foreground">خبرة واسعة في الصناعة الكهربائية</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center bg-primary/5 border-primary/20">
                <Award className="w-12 h-12 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">ISO</div>
                <div className="text-sm text-muted-foreground">شهادة جودة عالمية</div>
              </Card>
              <Card className="p-6 text-center bg-secondary/5 border-secondary/20">
                <Wrench className="w-12 h-12 text-secondary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">25+</div>
                <div className="text-sm text-muted-foreground">سنة من الخبرة</div>
              </Card>
            </div>
          </div>
        </Card>

        {/* Quote Card */}
        <Card className="backdrop-blur-md bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 p-8 md:p-12 text-center">
          <svg
            className="w-12 h-12 text-primary/40 mx-auto mb-6"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-xl md:text-2xl font-medium text-foreground mb-4 text-balance">
            "تعاملنا مع مركز النجم لتوريد كابلات أوردنة عمل كبيرة، والجودة كانت فوق التوقعات. مطابقة تماماً للمواصفات..."
          </blockquote>
          <div className="text-muted-foreground">- خالد المحمد، عميل</div>
        </Card>
      </div>
    </section>
  )
}
