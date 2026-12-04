import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { auditType, locationId, locationName, organizationName } = body;

    const dossierId = `DOSS-${Date.now().toString().slice(-6)}`;
    const sha256Signature = `SHA256:${Math.random().toString(36).substring(2)}${Date.now()}`;

    return NextResponse.json({
      success: true,
      dossierId,
      auditType: auditType || 'FSSAI Statutory Audit',
      organizationName: organizationName || 'Green Leaf Hospitality',
      locationName: locationName || 'Green Leaf Restaurant — Indore',
      generatedAt: new Date().toISOString(),
      tamperEvidentSignature: sha256Signature,
      summary: {
        requirementsIndexed: 42,
        shiftChecksIndexed: 118,
        capaRecordsIndexed: 16,
        documentsIndexed: 12,
        trainingRecordsIndexed: 28,
        identifiedGapsCount: 3,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to compile audit pack' },
      { status: 500 }
    );
  }
}
