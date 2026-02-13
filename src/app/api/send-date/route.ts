import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { type, date, location, food, dessert, suggestion } = body;

    const subject =
      type === "suggestion"
        ? "💌 New Suggestion for Your Date Plan"
        : "💖 New Date Plan Submitted!";

    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color:#e11d48;">${subject}</h2>
        <p><strong>Date:</strong> ${date || "-"}</p>
        <p><strong>Where:</strong> ${location || "-"}</p>
        <p><strong>Food:</strong> ${food || "-"}</p>
        <p><strong>Dessert:</strong> ${dessert || "-"}</p>
        <hr/>
        <h3>Suggestion / Extra Notes</h3>
        <p>${suggestion ? suggestion.replace(/\n/g, "<br/>") : "No extra suggestion."}</p>
      </div>
    `;

    await resend.emails.send({
      from: "Date Planner <onboarding@resend.dev>",
      to: "rathodronak843@gmail.com",
      subject,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
