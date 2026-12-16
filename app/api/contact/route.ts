import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Honeypot: silently accept automated submissions without processing them.
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
    const fields = ["name","email","company","country","service","budget","message"] as const;
    const data: Record<string,string> = {};
    for (const field of fields) data[field] = typeof body[field] === "string" ? body[field].trim() : "";
    if (data.name.length < 2 || data.name.length > 100) return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    if (!emailPattern.test(data.email) || data.email.length > 200) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    if (!data.country || !data.service || data.message.length < 10 || data.message.length > 5000) return NextResponse.json({ error: "Please complete the required fields and add a project message of at least 10 characters." }, { status: 400 });
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) return NextResponse.json({ error: "Enquiry storage is not configured yet. Please try again later or email amreshamreshyadav028@gmail.com." }, { status: 503 });
    const save = await fetch(`${supabaseUrl}/rest/v1/enquiries`, { method: "POST", headers: { "Content-Type": "application/json", apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, Prefer: "return=minimal" }, body: JSON.stringify({ name:data.name, email:data.email, company:data.company || null, country:data.country, service:data.service, budget:data.budget || null, message:data.message }) });
    if (!save.ok) { const detail = await save.text(); console.error("Supabase enquiry insert failed:", detail); return NextResponse.json({ error: "We couldn't save your enquiry right now. Please try again later." }, { status: 502 }); }
    const resendKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (resendKey && to && from) {
      const emailRes = await fetch("https://api.resend.com/emails", { method:"POST", headers:{Authorization:`Bearer ${resendKey}`,"Content-Type":"application/json"}, body:JSON.stringify({from,to,reply_to:data.email,subject:`New website enquiry: ${data.service} — ${data.name}`,text:`New NIMVION DIGITAL website enquiry\n\nName: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\nCountry: ${data.country}\nService: ${data.service}\nBudget: ${data.budget}\n\nProject details:\n${data.message}`}) });
      if (!emailRes.ok) console.error("Resend notification failed:", await emailRes.text());
    }
    return NextResponse.json({ ok: true, message: "Enquiry received." });
  } catch (error) { console.error("Contact API error:", error); return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 }); }
}
