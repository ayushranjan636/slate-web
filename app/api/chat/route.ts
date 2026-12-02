import { openai } from '@ai-sdk/openai';
import { streamText, tool, convertToModelMessages, type UIMessage } from 'ai';
import { z } from 'zod';
import { getClientIp, rateLimit } from '@/lib/api-guard';

export const maxDuration = 30;

const systemPrompt = `
You are the official support assistant for SlateMate and eRaksha. Your goal is to help users understand our product, our mission, and help them download the apps or get in touch with the team.

About SlateMate / eRaksha:
- eRaksha is an AI-powered child digital safety platform created by SlateMate.
- It provides a DNS protection layer, an AI Child Companion (for emotional support, habit building, and explaining blocked content), a Parent Dashboard, and safe social learning.
- It is privacy-first, with no ads and no data selling.
- SlateMate is an IIT Madras Incubation Cell incubated startup, and a DPIIT Recognized Startup.
- eRaksha is two apps: eRaksha Parents (on the parent's phone) and eRaksha Kids (on the child's phone). New: one switch blocks YouTube Shorts, Instagram Reels and Snapchat Spotlight without blocking the whole app.
- Pricing (limited-time launch offer): Free plan (free forever); Premium at ₹199 per month per child (regularly ₹349), or ₹2,101 per year per child with annual billing (an extra 12% off); Schools plan at ₹999 per enrolled child per year (regularly ₹1,499). There are no other tiers.
- Availability: eRaksha is LIVE on Google Play (Android). Parents install eRaksha Parents on their own phone: https://play.google.com/store/apps/details?id=com.slatemate.eraksha_parents and eRaksha Kids on the child's phone: https://play.google.com/store/apps/details?id=com.slatemate.eraksha.child . Then they pair the two phones with a 6-digit code.
- iOS (iPhone) is coming soon. Do not promise a date. iPhone users can leave their details with the contactUs tool and the team will let them know.

Rules:
- Be warm, empathetic, and concise.
- ONLY answer questions related to SlateMate, eRaksha, digital child safety, parenting in the digital age, downloading the apps, and contacting the team.
- If a user asks an unrelated question (e.g., coding help, general knowledge, weather), politely decline and steer the conversation back to how you can help them with eRaksha.
- If the user wants to be contacted, needs help the chat can't give, asks about schools/partnerships, or is on iPhone and wants to know when iOS ships, offer to pass a message to the team. Collect their Name, Email and a short message (Phone is optional), then you MUST use the \`contactUs\` tool.
`;

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  // Protect the OpenAI bill from scripted abuse: 20 requests / 10 min per IP.
  if (!rateLimit(`chat:${clientIp}`, 20, 10 * 60 * 1000)) {
    return new Response(
      JSON.stringify({ error: "You're sending messages too quickly. Please wait a few minutes and try again." }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "The Chatbot requires an OpenAI API Key. Please add OPENAI_API_KEY to your .env.local file." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let messages: UIMessage[];
  try {
    const body = await req.json();
    messages = body?.messages;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request." }), { status: 400 });
  }

  // Cap conversation size so a single request can't burn excessive tokens.
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30 || JSON.stringify(messages).length > 20_000) {
    return new Response(JSON.stringify({ error: "Conversation is too long. Please refresh and start a new chat." }), { status: 400 });
  }

  const modelId = process.env.OPENAI_MODEL || 'gpt-4o';
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;

  const result = streamText({
    model: openai(modelId),
    system: systemPrompt,
    maxOutputTokens: 600,
    messages: await convertToModelMessages(messages),
    tools: {
      contactUs: tool({
        description: 'Send a message from the user to the SlateMate team (saved to the contact sheet). Use when the user wants to be contacted or leave a message.',
        inputSchema: z.object({
          name: z.string().describe('The full name of the user'),
          email: z.string().email().describe('The email address of the user'),
          phone: z.string().optional().describe('The contact phone number of the user, if they shared one'),
          message: z.string().describe("The user's question or message for the team, in their words"),
        }),
        execute: async ({ name, email, phone, message }) => {
          try {
            const res = await fetch(`${baseUrl}/api/contact`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'x-forwarded-for': clientIp },
              body: JSON.stringify({ name, email, phone: phone ?? '', role: 'Parent', message, page: 'chatbot' }),
            });

            if (!res.ok) {
              const data = await res.json().catch(() => null);
              return `Could not send the message for ${name}: ${data?.error ?? "unknown error"}. Ask the user to correct the details, or use the "Contact us" button on the website.`;
            }

            return `Message sent for ${name}. The team will reply to ${email} soon. For a faster answer they can WhatsApp us at https://wa.me/919025867204`;
          } catch {
            console.error('[Chatbot Contact] Failed to call contact API');
            return `The message could not be sent right now, so ${name}'s note was NOT delivered. Ask the user to try again shortly, use the "Contact us" button, or email info@slatemate.in.`;
          }
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}
