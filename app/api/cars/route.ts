import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { db } from "@/lib/db";

/**
 * @swagger
 * /api/cars:
 *   get:
 *     tags: [Cars]
 *     summary: Get all car listings
 *     description: Returns the full ATTA Motors vehicle inventory, sorted by newest first.
 *     responses:
 *       200:
 *         description: List of all cars
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cars:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Car'
 *                 total:
 *                   type: integer
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export async function GET() {
  try {
    const cars = await db.car.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      cars: cars.map((car) => ({
        ...car,
        price: Number(car.price),
      })),
      total: cars.length,
    });
  } catch (err) {
    Sentry.captureException(err);
    console.error("[GET /api/cars] Error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
