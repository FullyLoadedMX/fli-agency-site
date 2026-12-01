export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const data = await request.json();

    // Honeypot spam protection
    if (data.website) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!data.fullName || !data.email || !data.businessName) {
      return new Response(
        JSON.stringify({ error: "Name, business name, and email are required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Fully Loaded Leads <leads@fullyloadedinnovations.co.uk>",
        to: ["hello@fullyloadedinnovations.co.uk"],
        reply_to: data.email,
        subject: `New Workflow Audit Request: ${data.businessName} (${data.tradeNiche || "Local SME"})`,
        html: `
          <h2>New 15-Minute Workflow Audit Request</h2>
          <p><strong>Name:</strong> ${data.fullName}</p>
          <p><strong>Business:</strong> ${data.businessName}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
          <p><strong>Sector:</strong> ${data.tradeNiche || "Not specified"}</p>
          <p><strong>Est. Monthly Missed Calls:</strong> ${data.monthlyMissedCalls || "Not specified"}</p>
          <p><strong>Biggest Bottleneck:</strong><br/>${data.bottleneck || "None entered"}</p>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const errText = await emailResponse.text();
      console.error("Resend error:", errText);
      return new Response(
        JSON.stringify({ error: "Failed to dispatch notification email." }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Invalid request payload." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
}