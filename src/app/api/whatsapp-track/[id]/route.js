
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/config/database.js";
import WhatsAppClick from "@/lib/models/WhatsAppClick.js";
import { withAuth } from "@/lib/middleware/auth.js";
import { handleError } from "@/lib/middleware/errorHandler.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    // Admin authentication
    const authResult = await withAuth(request, "admin");

    if (authResult.error) {
      return NextResponse.json(
        authResult.error.body,
        {
          status: authResult.error.statusCode,
        }
      );
    }

    const { id } = await params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid tracking record ID.",
        },
        { status: 400 }
      );
    }

    // Delete record
    const deletedClick =
      await WhatsAppClick.findByIdAndDelete(id);

    if (!deletedClick) {
      return NextResponse.json(
        {
          success: false,
          message: "Tracking record not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "WhatsApp click record deleted successfully.",
    });

  } catch (error) {
    console.error("WhatsApp Tracking Delete Error:", error);

    const { statusCode, body } = handleError(error);

    return NextResponse.json(body, {
      status: statusCode,
    });
  }
}
