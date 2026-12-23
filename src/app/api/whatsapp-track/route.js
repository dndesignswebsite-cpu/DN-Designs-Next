
import { NextResponse } from "next/server";

import connectDB from "@/lib/config/database.js";
import WhatsAppClick from "@/lib/models/WhatsAppClick.js";

import { withAuth } from "@/lib/middleware/auth.js";
import { handleError } from "@/lib/middleware/errorHandler.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ==========================================
// POST - TRACK CONTACT CLICKS
// WhatsApp, Phone, Email
// ==========================================

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      pageUrl,
      pageTitle,
      device,
      userAgent,
      clickType = "whatsapp",
      contactValue = "",
    } = body;

    // ======================================
    // VALIDATE PAGE URL
    // ======================================

    if (
      typeof pageUrl !== "string" ||
      !pageUrl.trim() ||
      pageUrl.length > 2048
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid page URL is required.",
        },
        { status: 400 }
      );
    }

    // ======================================
    // VALIDATE CLICK TYPE
    // ======================================

    const allowedClickTypes = [
      "whatsapp",
      "phone",
      "email",
    ];

    if (!allowedClickTypes.includes(clickType)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid click type.",
        },
        { status: 400 }
      );
    }

    // ======================================
    // VALIDATE DEVICE
    // ======================================

    const allowedDevices = [
      "Mobile",
      "Desktop",
      "Tablet",
      "Unknown",
    ];

    const safeDevice = allowedDevices.includes(device)
      ? device
      : "Unknown";

    // ======================================
    // SAVE CLICK
    // ======================================

    await WhatsAppClick.create({
      pageUrl: pageUrl.trim(),

      pageTitle:
        typeof pageTitle === "string"
          ? pageTitle.slice(0, 300)
          : "",

      clickType,

      contactValue:
        typeof contactValue === "string"
          ? contactValue.slice(0, 300)
          : "",

      device: safeDevice,

      userAgent:
        typeof userAgent === "string"
          ? userAgent.slice(0, 1000)
          : "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Contact click tracked successfully.",
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(
      "Contact Tracking POST Error:",
      error
    );

    const { statusCode, body } =
      handleError(error);

    return NextResponse.json(body, {
      status: statusCode,
    });
  }
}


// ==========================================
// GET - FETCH CONTACT TRACKING ANALYTICS
// ==========================================

export async function GET(request) {
  try {
    await connectDB();

    // ======================================
    // ADMIN AUTHENTICATION
    // ======================================

    const authResult = await withAuth(
      request,
      "admin",
      "editor",
      "user"
    );

    if (authResult.error) {
      return NextResponse.json(
        authResult.error.body,
        {
          status: authResult.error.statusCode,
        }
      );
    }

    // ======================================
    // QUERY PARAMETERS
    // ======================================

    const { searchParams } = new URL(request.url);

    const requestedPage = parseInt(
      searchParams.get("page") || "1",
      10
    );

    const requestedLimit = parseInt(
      searchParams.get("limit") || "10",
      10
    );

    const page = Number.isFinite(requestedPage)
      ? Math.max(1, requestedPage)
      : 1;

    const limit = Number.isFinite(requestedLimit)
      ? Math.min(100, Math.max(1, requestedLimit))
      : 10;

    // ======================================
    // INDIA TIMEZONE (IST)
    // ======================================

    const now = new Date();

    const istOffset = 330 * 60 * 1000;

    const istNow = new Date(
      now.getTime() + istOffset
    );

    const startOfToday = new Date(
      Date.UTC(
        istNow.getUTCFullYear(),
        istNow.getUTCMonth(),
        istNow.getUTCDate()
      ) - istOffset
    );

    const startOfMonth = new Date(
      Date.UTC(
        istNow.getUTCFullYear(),
        istNow.getUTCMonth(),
        1
      ) - istOffset
    );

    // ======================================
    // TOTAL CLICK COUNTS
    // ======================================

    const [
      totalClicks,
      todayClicks,
      monthlyClicks,
    ] = await Promise.all([
      WhatsAppClick.countDocuments(),

      WhatsAppClick.countDocuments({
        createdAt: {
          $gte: startOfToday,
          $lte: now,
        },
      }),

      WhatsAppClick.countDocuments({
        createdAt: {
          $gte: startOfMonth,
          $lte: now,
        },
      }),
    ]);

    // ======================================
    // CLICK TYPE ANALYTICS
    // ======================================

    const clickTypeWiseClicks =
      await WhatsAppClick.aggregate([
        {
          $group: {
            _id: {
              $ifNull: ["$clickType", "whatsapp"],
            },
            clicks: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            clicks: -1,
          },
        },
      ]);

    // ======================================
    // PAGE-WISE ANALYTICS
    // ======================================

    const pageWiseClicks =
      await WhatsAppClick.aggregate([
        {
          $group: {
            _id: "$pageUrl",
            clicks: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            clicks: -1,
          },
        },
        {
          $limit: 10,
        },
      ]);

    // ======================================
    // DEVICE-WISE ANALYTICS
    // ======================================

    const deviceWiseClicks =
      await WhatsAppClick.aggregate([
        {
          $group: {
            _id: "$device",
            clicks: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            clicks: -1,
          },
        },
      ]);

    // ======================================
    // CONTACT-WISE ANALYTICS
    // ======================================

    const contactWiseClicks =
      await WhatsAppClick.aggregate([
        {
          $match: {
            contactValue: {
              $exists: true,
              $ne: "",
            },
          },
        },
        {
          $group: {
            _id: {
              clickType: {
                $ifNull: ["$clickType", "whatsapp"],
              },
              contactValue: "$contactValue",
            },
            clicks: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            clicks: -1,
          },
        },
      ]);

    // ======================================
    // PAGINATION
    // ======================================

    const totalPages = Math.ceil(
      totalClicks / limit
    );

    const clicks = await WhatsAppClick.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    // ======================================
    // RESPONSE
    // ======================================

    return NextResponse.json({
      success: true,

      data: {
        stats: {
          totalClicks,
          todayClicks,
          monthlyClicks,
        },

        clickTypeWiseClicks,

        pageWiseClicks,

        deviceWiseClicks,

        contactWiseClicks,

        clicks,

        pagination: {
          page,
          limit,
          pages: totalPages,
          total: totalClicks,
        },
      },
    });

  } catch (error) {
    console.error(
      "Contact Tracking GET Error:",
      error
    );

    const { statusCode, body } =
      handleError(error);

    return NextResponse.json(body, {
      status: statusCode,
    });
  }
}
