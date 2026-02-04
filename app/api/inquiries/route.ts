import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")

  let query = supabase.from("customer_inquiries").select("*").order("created_at", { ascending: false })

  if (status) {
    query = query.eq("status", status)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching inquiries:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()

  // Validate required fields
  if (!body.name || !body.email || !body.subject || !body.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const inquiryData = {
    name: body.name,
    email: body.email,
    phone: body.phone || null,
    subject: body.subject,
    message: body.message,
    product_id: body.product_id || null,
    status: "new",
  }

  const { data, error } = await supabase.from("customer_inquiries").insert([inquiryData]).select().single()

  if (error) {
    console.error("Error creating inquiry:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { id, ...updates } = body

  if (!id) {
    return NextResponse.json({ error: "Missing inquiry ID" }, { status: 400 })
  }

  const { data, error } = await supabase
    .from("customer_inquiries")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Error updating inquiry:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  if (!id) {
    return NextResponse.json({ error: "Missing inquiry ID" }, { status: 400 })
  }

  const { error } = await supabase.from("customer_inquiries").delete().eq("id", id)

  if (error) {
    console.error("Error deleting inquiry:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
