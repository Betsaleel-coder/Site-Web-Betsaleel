import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastMessage = messages[messages.length - 1];

    if (!process.env.N8N_WEBHOOK_URL) {
      throw new Error('N8N_WEBHOOK_URL is not defined');
    }

    // Proxy request to N8N
    const response = await fetch(process.env.N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: lastMessage.content,
        history: messages,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('N8N Error Details:', errorData);
      throw new Error(`N8N responded with status: ${response.status}`);
    }

    // N8N returns either raw text or a JSON object
    // You might need to adjust this depending on your N8N workflow output
    const data = await response.text();
    
    return NextResponse.json({ text: data });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request to N8N.' },
      { status: 500 }
    );
  }
}
