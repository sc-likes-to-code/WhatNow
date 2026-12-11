import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';
import { OutdatedInfoReport } from '@/types/report';

// In-memory reports storage for Phase 3 prototype/admin demonstration
let reportsStore: OutdatedInfoReport[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { scenarioSlug, sourceId, issueType, details, userCountry } = body;

    if (!scenarioSlug || !issueType || !details) {
      return NextResponse.json(
        { success: false, error: 'Missing required report fields' },
        { status: 400 }
      );
    }

    const newReport: OutdatedInfoReport = {
      id: `report-${Date.now()}`,
      scenarioSlug,
      sourceId,
      issueType,
      details,
      submittedAt: new Date().toISOString(),
      status: 'OPEN',
      userCountry: userCountry || 'IN',
    };

    reportsStore.unshift(newReport);

    return NextResponse.json({
      success: true,
      reportId: newReport.id,
      message: 'Report submitted successfully',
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
    reports: reportsStore,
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
        { success: false, error: 'Missing report ID' },
        { status: 400 }
      );
    }

    reportsStore = reportsStore.filter((r) => r.id !== id);

    return NextResponse.json({
      success: true,
      message: 'Report deleted successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
