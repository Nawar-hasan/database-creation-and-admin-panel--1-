import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const key = searchParams.get("key")

  let query = supabase.from("site_settings").select("*")

  if (key) {
    query = query.eq("key", key).single()
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching settings:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { key, value } = body

  if (!key) {
    return NextResponse.json({ error: "Missing key" }, { status: 400 })
  }

  const { data, error } = await supabase
    .from("site_settings")
    .update({ value, updated_at: new Date().toISOString() })
    .eq("key", key)
    .select()
    .single()

  if (error) {
    console.error("Error updating setting:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const body = await request.json()

  const settingData = {
    key: body.key,
    value: body.value,
    type: body.type || "text",
    description: body.description || null,
  }

  const { data, error } = await supabase.from("site_settings").insert([settingData]).select().single()

  if (error) {
    console.error("Error creating setting:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
