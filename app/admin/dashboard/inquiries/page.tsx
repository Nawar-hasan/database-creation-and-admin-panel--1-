'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { ArrowRight, Mail, Phone, User, Calendar, Eye, Trash2, MessageSquare, Check, X } from 'lucide-react'

interface Inquiry {
  id: string
  name: string
  email: string
  phone?: string
  company?: string
  subject?: string
  message: string
  product_id?: string
  status: 'new' | 'read' | 'replied' | 'closed'
  notes?: string
  created_at: string
  products?: { name: string }
}

export default function InquiriesManagement() {
  const router = useRouter()
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }
    fetchInquiries()
  }, [router])

  const fetchInquiries = async () => {
    try {
      const response = await fetch('/api/inquiries')
      const data = await response.json()
      if (Array.isArray(data)) {
        setInquiries(data)
      }
    } catch (error) {
      console.error('Error fetching inquiries:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch('/api/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, notes }),
      })

      if (response.ok) {
        await fetchInquiries()
        setSelectedInquiry(null)
        setNotes('')
      }
    } catch (error) {
      console.error('Error updating inquiry:', error)
    }
  }

  const deleteInquiry = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الاستفسار؟')) return

    try {
      const response = await fetch(`/api/inquiries?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchInquiries()
        setSelectedInquiry(null)
      }
    } catch (error) {
      console.error('Error deleting inquiry:', error)
    }
  }

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; label: string }> = {
      new: { bg: 'bg-green-500/10', text: 'text-green-600', label: 'جديد' },
      read: { bg: 'bg-blue-500/10', text: 'text-blue-600', label: 'مقروء' },
      replied: { bg: 'bg-amber-500/10', text: 'text-amber-600', label: 'تم الرد' },
      closed: { bg: 'bg-gray-500/10', text: 'text-gray-600', label: 'مغلق' },
    }
    const badge = badges[status] || badges.new
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    )
  }

  const filteredInquiries = filterStatus === 'all' 
    ? inquiries 
    : inquiries.filter(i => i.status === filterStatus)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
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
            <div className="flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold">استفسارات العملاء</h1>
            </div>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            >
              <option value="all">جميع الاستفسارات</option>
              <option value="new">جديد</option>
              <option value="read">مقروء</option>
              <option value="replied">تم الرد</option>
              <option value="closed">مغلق</option>
            </select>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {filteredInquiries.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-xl font-medium text-muted-foreground">لا توجد استفسارات</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Inquiries List */}
            <div className="space-y-4">
              {filteredInquiries.map((inquiry) => (
                <Card
                  key={inquiry.id}
                  className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                    selectedInquiry?.id === inquiry.id ? 'ring-2 ring-primary' : ''
                  } ${inquiry.status === 'new' ? 'border-green-500/50' : ''}`}
                  onClick={() => {
                    setSelectedInquiry(inquiry)
                    setNotes(inquiry.notes || '')
                    if (inquiry.status === 'new') {
                      updateStatus(inquiry.id, 'read')
                    }
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{inquiry.name}</span>
                        {getStatusBadge(inquiry.status)}
                      </div>
                      <p className="text-sm font-medium text-primary mb-1">{inquiry.subject}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{inquiry.message}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {inquiry.email}
                        </span>
                        {inquiry.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {inquiry.phone}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 inline ml-1" />
                      {formatDate(inquiry.created_at)}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Selected Inquiry Detail */}
            {selectedInquiry && (
              <Card className="p-6 sticky top-24 h-fit">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">تفاصيل الاستفسار</h2>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(selectedInquiry.status)}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setSelectedInquiry(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-primary" />
                      <span className="font-medium text-lg">{selectedInquiry.name}</span>
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                      <a href={`mailto:${selectedInquiry.email}`} className="flex items-center gap-2 hover:text-primary">
                        <Mail className="w-4 h-4" />
                        {selectedInquiry.email}
                      </a>
                      {selectedInquiry.phone && (
                        <a href={`tel:${selectedInquiry.phone}`} className="flex items-center gap-2 hover:text-primary">
                          <Phone className="w-4 h-4" />
                          {selectedInquiry.phone}
                        </a>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-primary mb-2">{selectedInquiry.subject}</h3>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedInquiry.message}</p>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3 inline ml-1" />
                    {formatDate(selectedInquiry.created_at)}
                  </div>

                  <div className="border-t pt-4">
                    <label className="block text-sm font-medium mb-2">ملاحظات داخلية</label>
                    <Textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أضف ملاحظاتك هنا..."
                      rows={3}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() => updateStatus(selectedInquiry.id, 'replied')}
                      className="flex-1"
                    >
                      <Check className="w-4 h-4 ml-2" />
                      تم الرد
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => updateStatus(selectedInquiry.id, 'closed')}
                      className="flex-1"
                    >
                      <X className="w-4 h-4 ml-2" />
                      إغلاق
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => deleteInquiry(selectedInquiry.id)}
                      className="hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`}
                      className="flex-1"
                    >
                      <Button className="w-full">
                        <Mail className="w-4 h-4 ml-2" />
                        الرد عبر البريد
                      </Button>
                    </a>
                    {selectedInquiry.phone && (
                      <a href={`tel:${selectedInquiry.phone}`}>
                        <Button variant="outline">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
