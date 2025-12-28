import { NextResponse } from 'next/server';

interface Lead {
  name: string;
  email: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: Lead = await request.json();

    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const autoReply = {
      to: email,
      subject: 'Thank you for contacting Muze',
      message: 'Thank you for reaching out! We received your message and will get back to you within 24 hours.',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      lead: {
        name,
        email,
        message,
        timestamp: new Date().toISOString(),
      },
      autoReply,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
