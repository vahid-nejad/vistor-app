// app/api/export/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import ExcelJS from "exceljs";

const API_PASSWORD = process.env.EXPORT_API_PASSWORD;

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "رمز عبور الزامی است" },
        { status: 401 }
      );
    }

    if (authHeader.substring(7) !== API_PASSWORD) {
      return NextResponse.json(
        { error: "رمز عبور نادرست است" },
        { status: 403 }
      );
    }

    const visitors = await prisma.visitor.findMany({
      orderBy: { createdAt: "desc" },
    });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("بازدیدکنندگان", {
      views: [{ rightToLeft: true }],
    });

    worksheet.columns = [
      { header: "ردیف", key: "row", width: 8 },
      { header: "نام", key: "firstName", width: 15 },
      { header: "نام خانوادگی", key: "lastName", width: 20 },
      { header: "کد ملی", key: "nationalId", width: 15 },
      { header: "شماره موبایل", key: "phone", width: 15 },
      { header: "ایمیل", key: "email", width: 25 },
      { header: "شرکت/سازمان", key: "company", width: 25 },
      { header: "نوع شرکت", key: "companyType", width: 20 },
      { header: "سمت", key: "jobTitle", width: 20 },
      { header: "استان", key: "province", width: 15 },
      { header: "شهر", key: "city", width: 15 },
      { header: "هدف بازدید", key: "visitPurpose", width: 20 },
      { header: "نحوه آشنایی", key: "referralSource", width: 20 },
      { header: "توضیحات", key: "description", width: 40 },
      { header: "تاریخ ثبت", key: "createdAt", width: 20 },
    ];

    // Header style
    worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF4472C4" },
    };
    worksheet.getRow(1).alignment = {
      horizontal: "center",
      vertical: "middle",
    };

    visitors.forEach((visitor, index) => {
      worksheet.addRow({
        row: index + 1,
        ...visitor,
        nationalId: visitor.nationalId || "-",
        email: visitor.email || "-",
        company: visitor.company || "-",
        companyType: visitor.companyType || "-",
        referralSource: visitor.referralSource || "-",
        jobTitle: visitor.jobTitle || "-",
        province: visitor.province || "-",
        city: visitor.city || "-",
        visitPurpose: visitor.visitPurpose || "-",
        description: visitor.description || "-",

        createdAt: new Intl.DateTimeFormat("fa-IR").format(visitor.createdAt),
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="visitors_${
          new Date().toISOString().split("T")[0]
        }.xlsx"`,
      },
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "خطا در خروجی گرفتن" }, { status: 500 });
  }
}
