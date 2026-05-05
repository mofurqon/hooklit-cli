export const runtime = "nodejs";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string, limit = 100, windowMs = 3600000) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true };
  }

  if (record.count >= limit) {
    return { allowed: false };
  }

  record.count++;
  return { allowed: true };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  const rateLimitResult = checkRateLimit(ip, 5, 3600000); // 5 signups per hour

  if (!rateLimitResult.allowed) {
    return Response.json(
      { error: "Too many signup attempts. Try again later." },
      { status: 429 }
    );
  }

  const { email } = await request.json();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Invalid email" }, { status: 400 });
  }

  const timestamp = new Date().toISOString();

  console.log("WAITLIST_SIGNUP", JSON.stringify({ email, timestamp }));

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: [process.env.EMAIL_RECEIVER],
        subject: `New Hooklit waitlist signup: ${email}`,
        text: `${email} joined the Hooklit waitlist at ${timestamp}`,
      }),
    });
  } catch {
    // Non-fatal: signup is logged above regardless
  }

  return Response.json({ ok: true }, { status: 201 });
}
