import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto backdrop-blur-xl bg-gradient-to-br from-background/80 to-background/60 border border-border/50 rounded-3xl shadow-2xl p-8 md:p-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent mb-1">
                مركز النجم
              </h3>
              <p className="text-sm text-muted-foreground font-medium">
                لصناعة الكابلات والأسلاك الكهربائية
              </p>
            </div>
            <p className="text-muted-foreground mb-4 text-pretty">
              مركز النجم لصناعة وتلبيس الكابلات والأسلاك الكهربائية. 
              جودة عالية معتمدة ISO ومطابقة للمعايير الصناعية.
            </p>
            <p className="text-sm text-muted-foreground">
              حلب الحديثة، سوريا
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-muted-foreground hover:text-primary transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link href="#products" className="text-muted-foreground hover:text-primary transition-colors">
                  منتجاتنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+963944734084" className="text-muted-foreground hover:text-primary transition-colors">
                  +963 944 734 084
                </a>
              </li>
              <li>
                <a href="tel:+905349796832" className="text-muted-foreground hover:text-primary transition-colors">
                  +90 534 979 68 32
                </a>
              </li>
              <li>
                <a href="mailto:starcommercialcenter@gmail.com" className="text-muted-foreground hover:text-primary transition-colors break-all">
                  starcommercialcenter@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} مركز النجم. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
