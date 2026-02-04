import { Card } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'خالد المحمد',
    role: 'مهندس كهربائي',
    content: 'تعاملنا مع مركز النجم لتوريد كابلات أوردنة عمل كبيرة، والجودة كانت فوق التوقعات. مطابقة تماماً للمواصفات والتسليم كان في الوقت المحدد.',
    rating: 5,
  },
  {
    id: 2,
    name: 'أحمد السيد',
    role: 'صاحب شركة مقاولات',
    content: 'منتجات ممتازة وأسعار منافسة. التعامل مع الفريق كان احترافي جداً وخدمة التوصيل سريعة. أنصح بالتعامل معهم.',
    rating: 5,
  },
  {
    id: 3,
    name: 'محمد علي',
    role: 'مدير مشروع',
    content: 'جودة عالية والتزام بالمواعيد. استخدمنا منتجاتهم في عدة مشاريع وكانت النتائج ممتازة. شكراً لفريق العمل المحترف.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 backdrop-blur-sm mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 text-secondary"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="text-sm font-medium text-secondary">الشهادات والتوصيات</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            آراء عملائنا
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            نفخر بثقة عملائنا ورضاهم عن خدماتنا ومنتجاتنا
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="backdrop-blur-md bg-card/80 border-border/50 p-8 hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Quote Icon */}
              <svg
                className="w-10 h-10 text-primary/40 mb-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed text-pretty">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <div className="font-bold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="backdrop-blur-md bg-card/60 border-border/50 p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1000+</div>
            <div className="text-sm text-muted-foreground">عميل راضي</div>
          </Card>
          <Card className="backdrop-blur-md bg-card/60 border-border/50 p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">5000+</div>
            <div className="text-sm text-muted-foreground">طلب منجز</div>
          </Card>
          <Card className="backdrop-blur-md bg-card/60 border-border/50 p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">25+</div>
            <div className="text-sm text-muted-foreground">سنة خبرة</div>
          </Card>
          <Card className="backdrop-blur-md bg-card/60 border-border/50 p-6 text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">جودة مضمونة</div>
          </Card>
        </div>
      </div>
    </section>
  )
}
