import { Card } from '@/components/ui/card'
import { Scissors, Truck } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'تخصيص الطلبات',
    description: 'تنفيذ الطلبات الصناعية حسب المقاسات والمواصفات المطلوبة من العملاء.',
    gradient: 'from-primary/20 to-primary/5',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    icon: Truck,
    title: 'الشحن والتوصيل',
    description: 'توفير خدمة شحن وتوصيل الطلبات داخل وخارج المدينة بسرعة وأمان.',
    gradient: 'from-secondary/20 to-secondary/5',
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            خدماتنا
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            نقدم خدمات متكاملة لتلبية احتياجاتكم من الكابلات والأسلاك الكهربائية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`backdrop-blur-md bg-gradient-to-br ${service.gradient} border-border/50 p-8 hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className={`${service.iconBg} p-4 rounded-2xl flex-shrink-0`}>
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-3 text-balance">
                    {service.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                    {service.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info Card */}
        <Card className="mt-12 backdrop-blur-md bg-card/80 border-border/50 p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">مطابقة للمواصفات</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
              <div className="text-muted-foreground">دعم فني متواصل</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">سريع</div>
              <div className="text-muted-foreground">تسليم في الوقت المحدد</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
