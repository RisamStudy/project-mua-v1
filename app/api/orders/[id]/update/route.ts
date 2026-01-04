import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuthAPI } from "@/lib/auth";
import { 
  validateId, 
  sanitizeString, 
  validatePrice, 
  validateArray 
} from "@/lib/validators/input";

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Authentication check
    await requireAuthAPI();

    const { id } = await params;
    const validId = validateId(id);
    
    const body = await request.json();
    const {
      clientId,
      eventLocation,
      items,
      stageModelPhoto,
      chairModel,
      tentColorPhoto,
      softlensColor,
      dressPhotos,
      specialRequest,
      totalAmount,
      paidAmount,
      paymentStatus,
    } = body;

    // Validate required fields
    if (!clientId || !eventLocation || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "Client, event location, and items are required" },
        { status: 400 }
      );
    }

    // Validate and sanitize inputs
    const validClientId = validateId(clientId);
    const sanitizedEventLocation = sanitizeString(eventLocation, 500);
    const validItems = validateArray(items, 50) as any[];
    const validTotalAmount = validatePrice(totalAmount);
    const validPaidAmount = paidAmount !== undefined ? validatePrice(paidAmount) : 0;
    
    // Validate items structure
    for (const item of validItems) {
      if (!item.name || typeof item.name !== 'string') {
        return NextResponse.json(
          { message: "Each item must have a valid name" },
          { status: 400 }
        );
      }
      if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
        return NextResponse.json(
          { message: "Each item must have a valid quantity" },
          { status: 400 }
        );
      }
      if (!item.price || typeof item.price !== 'number' || item.price <= 0) {
        return NextResponse.json(
          { message: "Each item must have a valid price" },
          { status: 400 }
        );
      }
    }

    // Validate payment amount doesn't exceed total
    if (validPaidAmount > validTotalAmount) {
      return NextResponse.json(
        { message: "Paid amount cannot exceed total amount" },
        { status: 400 }
      );
    }

    // Calculate remaining amount
    const remainingAmount = validTotalAmount - validPaidAmount;

    // Sanitize optional fields
    const sanitizedChairModel = chairModel ? sanitizeString(chairModel, 255) : null;
    const sanitizedSoftlensColor = softlensColor ? sanitizeString(softlensColor, 255) : null;
    const sanitizedSpecialRequest = specialRequest ? sanitizeString(specialRequest, 1000) : null;

    // Process dress photos
    let processedDressPhotos = null;
    if (dressPhotos && Array.isArray(dressPhotos)) {
      processedDressPhotos = dressPhotos.filter(photo => photo && typeof photo === 'string');
      if (processedDressPhotos.length > 3) {
        return NextResponse.json(
          { message: "Maximum 3 dress photos allowed" },
          { status: 400 }
        );
      }
      if (processedDressPhotos.length === 0) {
        processedDressPhotos = null;
      }
    }

    // Update order
    const updatedOrder = await prisma.order.update({
      where: { id: validId },
      data: {
        clientId: validClientId,
        eventLocation: sanitizedEventLocation,
        items: validItems,
        stageModelPhoto: stageModelPhoto || null,
        chairModel: sanitizedChairModel,
        tentColorPhoto: tentColorPhoto || null,
        softlensColor: sanitizedSoftlensColor,
        dressPhotos: processedDressPhotos && processedDressPhotos.length > 0 ? processedDressPhotos : undefined,
        specialRequest: sanitizedSpecialRequest,
        totalAmount: validTotalAmount,
        paidAmount: validPaidAmount,
        remainingAmount,
        paymentStatus,
      },
      include: {
        client: {
          select: {
            brideName: true,
            groomName: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Order updated successfully",
      data: {
        id: updatedOrder.id,
        orderNumber: updatedOrder.orderNumber,
        totalAmount: updatedOrder.totalAmount.toString(),
        paidAmount: updatedOrder.paidAmount.toString(),
        remainingAmount: updatedOrder.remainingAmount.toString(),
        paymentStatus: updatedOrder.paymentStatus,
        client: updatedOrder.client,
      },
    });

  } catch (error: unknown) {
    console.error("Update order error:", error);

    const prismaError = error as { code?: string; message?: string };
    if (prismaError.code === "P2025") {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: prismaError.message || "Failed to update order" },
      { status: 500 }
    );
  }
}