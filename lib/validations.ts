// lib/validations.ts
import { z } from "zod";

export const visitorSchema = z.object({
  firstName: z.string().min(2, "نام باید حداقل ۲ کاراکتر باشد"),
  lastName: z.string().min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد"),
  nationalId: z.union([
    z.literal(""),
    z
      .string()
      .length(10, "کد ملی باید ۱۰ رقم باشد")
      .regex(/^\d+$/, "کد ملی باید فقط شامل اعداد باشد"),
  ]),
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
  email: z.email("ایمیل معتبر نیست").optional().or(z.literal("")),
  company: z
    .string()
    .min(2, "نام شرکت باید حداقل ۲ کاراکتر باشد")
    .or(z.literal("")),
  companyType: z
    .string()
    .min(1, "لطفاً نوع شرکت را انتخاب کنید")
    .or(z.literal("")),
  jobTitle: z
    .string()
    .min(2, "عنوان شغلی باید حداقل ۲ کاراکتر باشد")
    .or(z.literal("")),
  province: z.string().min(1, "لطفاً استان را انتخاب کنید").or(z.literal("")),
  city: z
    .string()
    .min(2, "نام شهر باید حداقل ۲ کاراکتر باشد")
    .or(z.literal("")),
  visitPurpose: z
    .string()
    .min(1, "لطفاً هدف بازدید را انتخاب کنید")
    .or(z.literal("")),
  referralSource: z.string().optional(),
  description: z
    .string()
    .max(1000, "توضیحات نمی‌تواند بیش از 1000 کاراکتر باشد")
    .or(z.literal("")),
});

export type VisitorFormData = z.infer<typeof visitorSchema>;

export const provinces = [
  "تهران",
  "اصفهان",
  "فارس",
  "خراسان رضوی",
  "آذربایجان شرقی",
  "آذربایجان غربی",
  "کرمان",
  "خوزستان",
  "مازندران",
  "گیلان",
  "قم",
  "البرز",
  "یزد",
  "کرمانشاه",
  "سیستان و بلوچستان",
  "گلستان",
  "هرمزگان",
  "همدان",
  "لرستان",
  "مرکزی",
  "اردبیل",
  "قزوین",
  "زنجان",
  "کردستان",
  "سمنان",
  "بوشهر",
  "چهارمحال و بختیاری",
  "خراسان شمالی",
  "خراسان جنوبی",
  "ایلام",
  "کهگیلویه و بویراحمد",
];

export const companyTypes = [
  "شرکت خصوصی",
  "شرکت دولتی",
  "سازمان دولتی",
  "دانشگاه / مرکز تحقیقاتی",
  "استارتاپ",
  "شخص حقیقی",
  "سایر",
];

export const visitPurposes = [
  "آشنایی با محصولات",
  "خرید تجهیزات",
  "همکاری تجاری",
  "سرمایه‌گذاری",
  "تحقیق و پژوهش",
  "کارآموزی / بازدید علمی",
  "سایر",
];

export const referralSources = [
  "تبلیغات تلویزیونی",
  "شبکه‌های اجتماعی",
  "وب‌سایت شرکت",
  "معرفی دوستان و آشنایان",
  "نمایشگاه‌های قبلی",
  "سایر",
];
