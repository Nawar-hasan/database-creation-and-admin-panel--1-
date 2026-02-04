'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LayoutDashboard, Package, Phone, LogOut, Plus, MessageSquare, Settings, RefreshCw } from 'lucide-react'

interface Stats {
  totalProducts: number
  activeProducts: number
  featuredProducts: number
  newInquiries: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    activeProducts: 0,
    featuredProducts: 0,
    newInquiries: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }
    fetchStats()
  }, [router])

  const fetchStats = async () => {
    setLoading(true)
    try {
      const [productsRes, inquiriesRes] = await Promise.all([
        fetch('/api/products?active=false'),
        fetch('/api/inquiries'),
      ])

      const products = await productsRes.json()
      const inquiries = await inquiriesRes.json()

      if (Array.isArray(products)) {
        setStats({
          totalProducts: products.length,
          activeProducts: products.filter((p: any) => p.is_active).length,
          featuredProducts: products.filter((p: any) => p.is_featured).length,
          newInquiries: Array.isArray(inquiries) ? inquiries.filter((i: any) => i.status === 'new').length : 0,
        })
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in')
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">لوحة التحكم</h1>
              <p className="text-sm text-muted-foreground">مركز النجم</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={fetchStats} disabled={loading}>
              <RefreshCw className={`w-4 h-4 ml-2 ${loading ? 'animate-spin' : ''}`} />
              تحديث
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 ml-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
                <p className="text-3xl font-bold text-primary mt-1">{stats.totalProducts}</p>
              </div>
              <Package className="w-12 h-12 text-primary/50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المنتجات النشطة</p>
                <p className="text-3xl font-bold text-secondary mt-1">{stats.activeProducts}</p>
              </div>
              <Package className="w-12 h-12 text-secondary/50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-amber-500/5 border-amber-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المنتجات المميزة</p>
                <p className="text-3xl font-bold text-amber-600 mt-1">{stats.featuredProducts}</p>
              </div>
              <Package className="w-12 h-12 text-amber-500/50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">استفسارات جديدة</p>
                <p className="text-3xl font-bold text-green-600 mt-1">{stats.newInquiries}</p>
              </div>
              <MessageSquare className="w-12 h-12 text-green-500/50" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold mb-4">الوصول السريع</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/admin/dashboard/products">
            <Card className="p-6 hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-primary/5 border-primary/20 group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">إدارة المنتجات</h3>
                  <p className="text-sm text-muted-foreground">
                    إضافة وتعديل وحذف المنتجات
                  </p>
                </div>
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/dashboard/contact">
            <Card className="p-6 hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-secondary/5 border-secondary/20 group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Phone className="w-8 h-8 text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">معلومات الاتصال</h3>
                  <p className="text-sm text-muted-foreground">
                    تحديث معلومات التواصل والعنوان
                  </p>
                </div>
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-secondary transition-colors" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/dashboard/inquiries">
            <Card className="p-6 hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-green-500/5 border-green-500/20 group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <MessageSquare className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">استفسارات العملاء</h3>
                  <p className="text-sm text-muted-foreground">
                    عرض والرد على استفسارات العملاء
                  </p>
                  {stats.newInquiries > 0 && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-500 text-white mt-1">
                      {stats.newInquiries} جديد
                    </span>
                  )}
                </div>
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-green-600 transition-colors" />
              </div>
            </Card>
          </Link>
        </div>

        {/* Database Info */}
        <div className="mt-8">
          <Card className="p-6 bg-muted/30">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              معلومات قاعدة البيانات
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-lg bg-background">
                <p className="text-muted-foreground">جداول قاعدة البيانات</p>
                <ul className="mt-2 space-y-1">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    products - جدول المنتجات
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    product_images - صور المنتجات
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    contact_info - معلومات الاتصال
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    customer_inquiries - استفسارات العملاء
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    site_settings - إعدادات الموقع
                  </li>
                </ul>
              </div>
              <div className="p-3 rounded-lg bg-background">
                <p className="text-muted-foreground">ملاحظات</p>
                <p className="mt-2 text-xs leading-relaxed">
                  يمكنك تشغيل ملف <code className="px-1 py-0.5 rounded bg-muted">scripts/complete-database-setup.sql</code> على Supabase لإنشاء جميع الجداول والبيانات الافتراضية.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
