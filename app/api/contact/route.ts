import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("contact_info")
      .select("*")
      .limit(1)
      .single()

    if (error && error.code !== "PGRST116") throw error

    if (data) {
      // Transform to array format for the frontend
      const contactArray = [
        { id: "1", key: "company_name", value: data.company_name || "", label: "اسم الشركة", type: "text" },
        { id: "2", key: "phone", value: data.phone || "", label: "رقم الهاتف", type: "phone" },
        { id: "3", key: "email", value: data.email || "", label: "البريد الإلكتروني", type: "email" },
        { id: "4", key: "whatsapp", value: data.whatsapp || "", label: "واتساب", type: "phone" },
        { id: "5", key: "address", value: data.address || "", label: "العنوان", type: "text" },
        { id: "6", key: "city", value: data.city || "", label: "المدينة", type: "text" },
        { id: "7", key: "country", value: data.country || "", label: "البلد", type: "text" },
        { id: "8", key: "working_hours", value: data.working_hours || "", label: "ساعات العمل", type: "text" },
        { id: "9", key: "facebook_url", value: data.facebook_url || "", label: "فيسبوك", type: "url" },
        { id: "10", key: "instagram_url", value: data.instagram_url || "", label: "انستقرام", type: "url" },
        { id: "11", key: "twitter_url", value: data.twitter_url || "", label: "تويتر", type: "url" },
        { id: "12", key: "linkedin_url", value: data.linkedin_url || "", label: "لينكدإن", type: "url" },
        { id: "13", key: "google_maps_url", value: data.google_maps_url || "", label: "خرائط جوجل", type: "url" },
      ]
      return NextResponse.json(contactArray)
    }

    return NextResponse.json([])
  } catch (error) {
    console.error("Error fetching contact info:", error)
    return NextResponse.json({ error: "Failed to fetch contact info" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()

    // Get existing contact info
    const { data: existing } = await supabase
      .from("contact_info")
      .select("id")
      .limit(1)
      .single()

    if (existing) {
      const { error } = await supabase
        .from("contact_info")
        .update({ 
          [body.key]: body.value, 
          updated_at: new Date().toISOString() 
        })
        .eq("id", existing.id)

      if (error) throw error
    } else {
      const { error } = await supabase
        .from("contact_info")
        .insert([{ 
          [body.key]: body.value, 
          company_name: body.key === "company_name" ? body.value : "Star Center" 
        }])

      if (error) throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating contact info:", error)
    return NextResponse.json({ error: "Failed to update contact info" }, { status: 500 })
  }
}

// Handle contact form submissions (customer inquiries)
export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { data, error } = await supabase
      .from("customer_inquiries")
      .insert([
        {
          name: body.name,
          email: body.email,
          phone: body.phone || null,
          company: body.company || null,
          subject: body.subject || null,
          message: body.message,
          product_id: body.product_id || null,
          status: "new",
        },
      ])
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error("Error submitting inquiry:", error)
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 })
  }
}
