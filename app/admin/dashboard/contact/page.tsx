'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowRight, Save, Mail, Phone, MapPin, Globe } from 'lucide-react'

interface ContactInfo {
  id: string
  key: string
  value: string
  label: string
  type: string
}

export default function ContactManagement() {
  const router = useRouter()
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editedValues, setEditedValues] = useState<{ [key: string]: string }>({})

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }
    fetchContactInfo()
  }, [router])

  const fetchContactInfo = async () => {
    try {
      const response = await fetch('/api/contact')
      const data = await response.json()
      setContactInfo(data)
      
      // Initialize edited values
      const values: { [key: string]: string } = {}
      data.forEach((item: ContactInfo) => {
        values[item.key] = item.value
      })
      setEditedValues(values)
    } catch (error) {
      console.error('Error fetching contact info:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (key: string) => {
    setSaving(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: editedValues[key] }),
      })

      if (response.ok) {
        await fetchContactInfo()
        alert('تم الحفظ بنجاح!')
      }
    } catch (error) {
      console.error('Error saving contact info:', error)
      alert('حدث خطأ أثناء الحفظ')
    } finally {
      setSaving(false)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'email':
        return <Mail className="w-5 h-5" />
      case 'phone':
        return <Phone className="w-5 h-5" />
      case 'url':
        return <Globe className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>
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
            <h1 className="text-2xl font-bold">معلومات الاتصال</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-4">
          {contactInfo.map((item) => (
            <Card key={item.id} className="p-6 hover:shadow-lg transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                  {getIcon(item.type)}
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-2">{item.label}</label>
                  <div className="flex gap-2">
                    <Input
                      value={editedValues[item.key] || ''}
                      onChange={(e) =>
                        setEditedValues({ ...editedValues, [item.key]: e.target.value })
                      }
                      className="flex-1"
                      dir={item.type === 'url' || item.type === 'email' ? 'ltr' : 'rtl'}
                    />
                    <Button
                      onClick={() => handleSave(item.key)}
                      disabled={saving || editedValues[item.key] === item.value}
                    >
                      <Save className="w-4 h-4 ml-2" />
                      حفظ
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
