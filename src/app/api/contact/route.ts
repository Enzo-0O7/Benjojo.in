import { NextRequest, NextResponse } from "next/server";

import { contactSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  try {
    // -------------------------------
    // Parse Request and Validate Input
    // -------------------------------
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.errors.map((item) => item.message).join(" "),
        },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;

    // -------------------------------
    // Discord Webhook
    // -------------------------------
    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (!webhook) {
      return NextResponse.json(
        {
          success: false,
          error: "Discord webhook is not configured.",
        },
        { status: 500 }
      );
    }

    // -------------------------------
    // Cloudflare Headers
    // -------------------------------
    const country = req.headers.get("cf-ipcountry") ?? "Unknown";
    const city = req.headers.get("cf-ipcity") ?? "Unknown";

    const ip =
      req.headers.get("cf-connecting-ip") ??
      req.headers.get("x-forwarded-for") ??
      "Unknown";

    const ipVersion = ip.includes(":") ? "IPv6" : "IPv4";

    const userAgent = req.headers.get("user-agent") ?? "Unknown";

    // -------------------------------
    // Device Detection
    // -------------------------------
    const device = /Mobile|Android|iPhone|iPad/i.test(userAgent)
      ? "📱 Mobile"
      : "💻 Desktop";

    // -------------------------------
    // Browser Detection
    // -------------------------------
    let browser = "Unknown";

    if (/Edg/i.test(userAgent))
      browser = "Microsoft Edge";
    else if (/Chrome/i.test(userAgent))
      browser = "Google Chrome";
    else if (/Firefox/i.test(userAgent))
      browser = "Mozilla Firefox";
    else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent))
      browser = "Safari";

    // -------------------------------
    // Operating System
    // -------------------------------
    let os = "Unknown";

    if (/Windows/i.test(userAgent))
      os = "Windows";
    else if (/Macintosh|Mac OS/i.test(userAgent))
      os = "macOS";
    else if (/Android/i.test(userAgent))
      os = "Android";
    else if (/iPhone|iPad/i.test(userAgent))
      os = "iOS";
    else if (/Linux/i.test(userAgent))
      os = "Linux";

    // -------------------------------
    // Discord Request
    // -------------------------------
    const discordResponse = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: "<@1177830717846212661>",

        allowed_mentions: {
          users: ["1177830717846212661"],
        },

        username: "Benjojo Contact Bot",

        avatar_url: "https://benjojo.in/favicon.ico",

        embeds: [
          {
            title: "📬 New Portfolio Contact",

            url: "https://benjojo.in",

            description:
              "A new message has been submitted through your portfolio contact form.",

            color: 0x2563eb,

            timestamp: new Date().toISOString(),

            fields: [
              {
                name: "👤 Name",
                value: `**${name}**`,
                inline: true,
              },
              {
                name: "📧 Email",
                value: `[${email}](mailto:${email})`,
                inline: true,
              },
              {
                name: "🌍 Country",
                value:
                  city !== "Unknown"
                    ? `${country} • ${city}`
                    : country,
                inline: true,
              },
              {
                name: "🌐 Network",
                value: `${ipVersion}\n||${ip}||`,
                inline: true,
              },
              {
                name: "💻 Browser",
                value: browser,
                inline: true,
              },
              {
                name: "🖥️ OS",
                value: os,
                inline: true,
              },
              {
                name: "📱 Device",
                value: device,
                inline: true,
              },
              {
                name: "📄 User Agent",
                value: `||${userAgent}||`,
                inline: false,
              },
              {
                name: "💬 Message",
                value: `>>> ${message}`,
                inline: false,
              },
            ],

            thumbnail: {
              url: "https://benjojo.in/favicon.ico",
            },

            footer: {
              text: "Benjojo Portfolio • benjojo.in",
              icon_url: "https://benjojo.in/favicon.ico",
            },
          },
        ],
      }),
    });

    if (!discordResponse.ok) {
      const error = await discordResponse.text();

      console.error(
        "Discord Error:",
        discordResponse.status,
        error
      );

      return NextResponse.json(
        {
          success: false,
          error: "Discord webhook failed.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });

  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error.",
      },
      { status: 500 }
    );
  }
}