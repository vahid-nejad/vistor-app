// app/api/submit/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { visitorSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validationResult = visitorSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "اطلاعات ورودی معتبر نیست" },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Check duplicate
    const existing = await prisma.visitor.findUnique({
      where: { nationalId: data.nationalId },
    });

    if (existing && data.nationalId !== "") {
      return NextResponse.json(
        { error: "این کد ملی قبلاً ثبت شده است" },
        { status: 409 }
      );
    }

    await prisma.visitor.create({
      data: {
        ...data,
        nationalId: data.nationalId || null,
        email: data.email || null,
        company: data.company || null,
        companyType: data.companyType || null,
        jobTitle: data.jobTitle || null,
        province: data.province || null,
        city: data.city || null,
        visitPurpose: data.visitPurpose || null,
        referralSource: data.referralSource || null,
        description: data.description || null,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "خطا در ثبت اطلاعات" }, { status: 500 });
  }
}
