import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'UNREAD' | 'READ' | 'RESPONDED';
}

// In-memory store for Contact Messages
let contactMessagesStore: ContactMessage[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required contact fields' },
        { status: 400 }
      );
    }

    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      submittedAt: new Date().toISOString(),
      status: 'UNREAD',
    };

    contactMessagesStore.unshift(newMessage);

    return NextResponse.json({
      success: true,
      messageId: newMessage.id,
      message: 'Contact message received successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  return NextResponse.json({
    success: true,
    messages: contactMessagesStore,
  });
}

export async function DELETE(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Missing message ID' },
        { status: 400 }
      );
    }

    contactMessagesStore = contactMessagesStore.filter((m) => m.id !== id);

    return NextResponse.json({
      success: true,
      message: 'Contact message deleted successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
