import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Music2, MessageCircle, MapPinIcon, ShoppingCart } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: 'البريد الإلكتروني',
    value: 'starcommercialcenter@gmail.com',
    href: 'mailto:starcommercialcenter@gmail.com',
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Phone,
    title: 'رقم الهاتف',
    value: '+963 944 734 084',
    href: 'tel:+963944734084',
    gradient: 'from-secondary/20 to-secondary/5',
    iconColor: 'text-secondary',
  },
  {
    icon: Phone,
    title: 'رقم بديل',
    value: '+90 534 979 68 32',
    href: 'tel:+905349796832',
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: MapPin,
    title: 'الموقع',
    value: 'حلب العويجة، سوريا',
    href: 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8',
    gradient: 'from-secondary/20 to-secondary/5',
    iconColor: 'text-secondary',
  },
]

const workingHours = [
  { day: 'الاثنين', hours: '09:00 AM - 06:00 PM' },
  { day: 'الثلاثاء', hours: '09:00 AM - 06:00 PM' },
  { day: 'الأربعاء', hours: '09:00 AM - 06:00 PM' },
  { day: 'الخميس', hours: '09:00 AM - 06:00 PM' },
  { day: 'الجمعة', hours: '09:00 AM - 06:00 PM' },
  { day: 'السبت', hours: '09:00 AM - 06:00 PM' },
  { day: 'الأحد', hours: 'مغلق' },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">اتصل بنا</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            نحن هنا لخدمتك
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            تواصل معنا في أي وقت، فريقنا جاهز للإجابة على استفساراتك
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="block group"
              >
                <Card className={`backdrop-blur-md bg-gradient-to-br ${info.gradient} border-border/50 p-6 hover:scale-[1.02] transition-transform duration-300 h-full`}>
                  <div className="flex items-start gap-4">
                    <div className="bg-background/50 p-3 rounded-xl">
                      <info.icon className={`w-6 h-6 ${info.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground mb-1">{info.title}</div>
                      <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors text-balance">
                        {info.value}
                      </div>
                    </div>
                  </div>
                </Card>
              </a>
            ))}
          </div>

          {/* Working Hours */}
          <Card className="backdrop-blur-md bg-card/80 border-border/50 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">ساعات العمل</h3>
            </div>
            
            <div className="space-y-3">
              {workingHours.map((schedule, index) => (
                <div
                  key={index}
                  className={`flex justify-between items-center pb-3 ${
                    index !== workingHours.length - 1 ? 'border-b border-border/50' : ''
                  }`}
                >
                  <span className="text-foreground font-medium">{schedule.day}</span>
                  <span className={`text-sm ${schedule.hours === 'مغلق' ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Social Media Links */}
        <Card className="mt-8 backdrop-blur-md bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-6">تابعنا على وسائل التواصل</h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              { name: 'WhatsApp', icon: MessageCircle, href: 'https://whatsapp.com/channel/0029Va7oyepF1YlPOn2IjE33', color: 'hover:bg-green-500/20 hover:border-green-500/50', iconColor: 'text-green-500' },
              { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/1CeTCuhHQA/', color: 'hover:bg-blue-500/20 hover:border-blue-500/50', iconColor: 'text-blue-500' },
              { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/star.center7?igsh=MWdhZWNvbnNkY3g2dg==', color: 'hover:bg-pink-500/20 hover:border-pink-500/50', iconColor: 'text-pink-500' },
              { name: 'TikTok', icon: Music2, href: 'https://www.tiktok.com/@starcenter6?_t=ZS-90s4MinusnB&_r=1', color: 'hover:bg-purple-500/20 hover:border-purple-500/50', iconColor: 'text-purple-500' },
              { name: 'X (Twitter)', icon: () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, href: 'https://x.com/StarCenter50?t=UTRO8WEe4chyLfl1Cw8zpQ&s=09', color: 'hover:bg-gray-500/20 hover:border-gray-500/50', iconColor: 'text-gray-400' },
              { name: 'موقع الخرائط', icon: MapPinIcon, href: 'https://maps.app.goo.gl/aPw6cTYzaeA8F8Mj8', color: 'hover:bg-red-500/20 hover:border-red-500/50', iconColor: 'text-red-500' },
              { name: 'موقع التسوق', icon: ShoppingCart, href: 'https://mytopcard.com/najm12', color: 'hover:bg-orange-500/20 hover:border-orange-500/50', iconColor: 'text-orange-500' },
            ].map((social) => {
              const IconComponent = social.icon
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-xl bg-card/60 border border-border hover:scale-110 transition-all ${social.color} group`}
                  aria-label={social.name}
                >
                  {typeof IconComponent === 'function' ? (
                    <IconComponent />
                  ) : (
                    <IconComponent className={`w-6 h-6 ${social.iconColor} group-hover:scale-110 transition-transform`} />
                  )}
                </a>
              )
            })}
          </div>
        </Card>
      </div>
    </section>
  )
}
