'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowRight, Plus, Edit, Trash2, Save, X, Package } from 'lucide-react'

interface Product {
  id: string
  name: string
  category: string
  description: string
  price: number | null
  in_stock: boolean
  image_url: string | null
  specifications: Record<string, string>
  created_at: string
}

export default function ProductsManagement() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'كابلات كهربائية',
    description: '',
    price: null,
    in_stock: true,
    image_url: '',
    specifications: {},
  })

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }
    fetchProducts()
  }, [router])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      const url = '/api/products'
      const method = editingId ? 'PUT' : 'POST'
      const body = editingId ? { ...formData, id: editingId } : formData

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        await fetchProducts()
        setEditingId(null)
        setIsAdding(false)
        setFormData({
          name: '',
          category: 'كابلات كهربائية',
          description: '',
          price: null,
          in_stock: true,
          image_url: '',
          specifications: {},
        })
      }
    } catch (error) {
      console.error('Error saving product:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return

    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchProducts()
      }
    } catch (error) {
      console.error('Error deleting product:', error)
    }
  }

  const startEdit = (product: Product) => {
    setEditingId(product.id)
    setFormData(product)
    setIsAdding(false)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setIsAdding(false)
    setFormData({
      name: '',
      category: 'كابلات كهربائية',
      description: '',
      price: null,
      in_stock: true,
      image_url: '',
      specifications: {},
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard">
              <Button variant="outline" size="icon">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">إدارة المنتجات</h1>
          </div>
          <Button onClick={() => setIsAdding(true)} disabled={isAdding || editingId !== null}>
            <Plus className="w-4 h-4 ml-2" />
            إضافة منتج
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Add/Edit Form */}
        {(isAdding || editingId) && (
          <Card className="p-6 mb-8 bg-card/80 backdrop-blur-xl border-primary/20">
            <h2 className="text-xl font-bold mb-6">
              {editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">اسم المنتج</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="مثال: كابلات كهربائية نحاسية"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">التصنيف</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="كابلات كهربائية">كابلات كهربائية</option>
                  <option value="أسلاك">أسلاك</option>
                  <option value="ألياف بصرية">ألياف بصرية</option>
                  <option value="أسلاك تحكم">أسلاك تحكم</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">الوصف</label>
                <Textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="وصف المنتج..."
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">السعر (ريال)</label>
                <Input
                  type="number"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value ? parseFloat(e.target.value) : null })}
                  placeholder="مثال: 150.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">رابط الصورة</label>
                <Input
                  value={formData.image_url || ''}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="/images/product.jpg"
                  dir="ltr"
                />
              </div>
              <div className="md:col-span-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.in_stock}
                    onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium">متوفر في المخزون</span>
                </label>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 ml-2" />
                حفظ
              </Button>
              <Button variant="outline" onClick={cancelEdit}>
                <X className="w-4 h-4 ml-2" />
                إلغاء
              </Button>
            </div>
          </Card>
        )}

        {/* Products List */}
        {products.length === 0 ? (
          <Card className="p-12 text-center bg-card/80 backdrop-blur-xl">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">لا توجد منتجات</h3>
            <p className="text-muted-foreground mb-4">ابدأ بإضافة منتجك الأول</p>
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="w-4 h-4 ml-2" />
              إضافة منتج
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="p-6 hover:shadow-lg transition-all bg-card/80 backdrop-blur-xl">
                <div className="flex items-start gap-4">
                  {product.image_url && (
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <Image
                        src={product.image_url || "/placeholder.svg"}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{product.name}</h3>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {product.category}
                      </span>
                      {product.in_stock ? (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                          متوفر
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-600">
                          غير متوفر
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                    {product.price && (
                      <p className="text-lg font-semibold text-primary">{product.price.toFixed(2)} ريال</p>
                    )}
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Button variant="outline" size="icon" onClick={() => startEdit(product)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(product.id)}
                      className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
