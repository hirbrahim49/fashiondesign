import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email address is required' },
        { status: 400 }
      );
    }

    // Just store the email in console for now
    console.log('🎉 New Subscriber:', {
      email: email,
      date: new Date().toLocaleString(),
      website: 'Style Beyond Boundaries'
    });

    // You can later add:
    // - Save to a database
    // - Send to Google Sheets
    // - Integrate with a proper email service

    return NextResponse.json(
      { 
        success: true,
        message: 'Thank you for subscribing! You will receive exclusive fashion updates soon.' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Subscription error:', error);
    
    return NextResponse.json(
      { 
        success: false,
        error: 'Subscription service temporarily unavailable. Please try again later.' 
      },
      { status: 500 }
    );
  }
}