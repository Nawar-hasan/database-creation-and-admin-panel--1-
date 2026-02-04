import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role key for admin operations
export const createServerClient = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

// Alias for createServerClient
export const createSupabaseClient = () => supabase

// Types matching actual database schema
export interface Product {
  id: string
  name: string
  description: string | null
  category: string
  price: number | null
  in_stock: boolean
  image_url: string | null
  specifications: Record<string, string>
  created_at: string
  updated_at: string
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text: string | null
  is_primary: boolean
  display_order: number
  created_at: string
}

export interface ContactInfo {
  id: string
  company_name: string
  address: string | null
  city: string | null
  country: string | null
  phone: string | null
  email: string | null
  whatsapp: string | null
  working_hours: string | null
  google_maps_url: string | null
  facebook_url: string | null
  instagram_url: string | null
  twitter_url: string | null
  linkedin_url: string | null
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: string
  username: string
  email: string
  password_hash: string
  full_name: string | null
  role: string
  is_active: boolean
  last_login: string | null
  created_at: string
  updated_at: string
}

export interface AdminSession {
  id: string
  admin_id: string
  session_token: string
  expires_at: string
  ip_address: string | null
  user_agent: string | null
  created_at: string
}

export interface SiteSetting {
  id: string
  setting_key: string
  setting_value: string | null
  setting_type: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface CustomerInquiry {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  subject: string | null
  message: string
  product_id: string | null
  status: string
  notes: string | null
  created_at: string
  updated_at: string
}

// Database type helper
export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Product, 'id' | 'created_at'>>
      }
      product_images: {
        Row: ProductImage
        Insert: Omit<ProductImage, 'id' | 'created_at'>
        Update: Partial<Omit<ProductImage, 'id' | 'created_at'>>
      }
      contact_info: {
        Row: ContactInfo
        Insert: Omit<ContactInfo, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<ContactInfo, 'id' | 'created_at'>>
      }
      admin_users: {
        Row: AdminUser
        Insert: Omit<AdminUser, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<AdminUser, 'id' | 'created_at'>>
      }
      admin_sessions: {
        Row: AdminSession
        Insert: Omit<AdminSession, 'id' | 'created_at'>
        Update: Partial<Omit<AdminSession, 'id' | 'created_at'>>
      }
      site_settings: {
        Row: SiteSetting
        Insert: Omit<SiteSetting, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<SiteSetting, 'id' | 'created_at'>>
      }
      customer_inquiries: {
        Row: CustomerInquiry
        Insert: Omit<CustomerInquiry, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<CustomerInquiry, 'id' | 'created_at'>>
      }
    }
  }
}
