// components/forms/visitor-form.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "./form-field";
import { FormSelect } from "./form-select";
import {
  visitorSchema,
  type VisitorFormData,
  provinces,
  companyTypes,
  visitPurposes,
  referralSources,
} from "@/lib/validations";
import { Label } from "@radix-ui/react-label";
import { Textarea } from "./ui/textarea";

export function VisitorForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<VisitorFormData>({
    resolver: zodResolver(visitorSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalId: "",
      phone: "",
      email: "",
      company: "",
      companyType: "",
      jobTitle: "",
      province: "",
      city: "",
      visitPurpose: "",
      referralSource: "",
      description: "",
    },
  });

  const watchedValues = watch();

  const onSubmit = async (data: VisitorFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "خطا در ثبت اطلاعات");
      }

      toast.success("اطلاعات شما با موفقیت ثبت شد!", {
        description: "از ثبت‌نام شما متشکریم",
      });
      reset();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطا در ارسال اطلاعات"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto backdrop-blur-lg bg-white/90 dark:bg-gray-900/90 shadow-2xl border-0">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl font-bold text-gray-800 dark:text-white">
          فرم ثبت‌نام بازدیدکننده
        </CardTitle>
        <p className="text-muted-foreground text-sm mt-2">
          لطفاً اطلاعات خود را با دقت وارد نمایید
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Info */}
          <FormSection title="اطلاعات شخصی">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                id="firstName"
                label="نام"
                required
                error={errors.firstName?.message}
                inputProps={{
                  ...register("firstName"),
                  placeholder: "نام خود را وارد کنید",
                }}
              />
              <FormField
                id="lastName"
                label="نام خانوادگی"
                required
                error={errors.lastName?.message}
                inputProps={{
                  ...register("lastName"),
                  placeholder: "نام خانوادگی خود را وارد کنید",
                }}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                id="nationalId"
                label="کد ملی"
                error={errors.nationalId?.message}
                inputProps={{
                  ...register("nationalId"),
                  placeholder: "۱۰ رقم",
                  maxLength: 10,
                  inputMode: "numeric",
                }}
              />
              <FormField
                id="phone"
                label="شماره موبایل"
                required
                error={errors.phone?.message}
                inputProps={{
                  ...register("phone"),
                  placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
                  maxLength: 11,
                  inputMode: "tel",
                }}
              />
            </div>
            <FormField
              id="email"
              label="ایمیل"
              error={errors.email?.message}
              inputProps={{
                ...register("email"),
                placeholder: "example@email.com",
                type: "email",
                dir: "ltr",
                className: "text-left",
              }}
            />
          </FormSection>

          {/* Company Info */}
          <FormSection title="اطلاعات شرکت/سازمان">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                id="company"
                label="نام شرکت/سازمان"
                error={errors.company?.message}
                inputProps={{
                  ...register("company"),
                  placeholder: "نام شرکت یا سازمان",
                }}
              />
              <FormSelect
                id="companyType"
                label="نوع شرکت/سازمان"
                placeholder="انتخاب کنید"
                options={companyTypes}
                value={watchedValues.companyType}
                onValueChange={(value) => setValue("companyType", value)}
                error={errors.companyType?.message}
              />
            </div>
            <FormField
              id="jobTitle"
              label="سمت/عنوان شغلی"
              error={errors.jobTitle?.message}
              inputProps={{
                ...register("jobTitle"),
                placeholder: "مثال: مدیر فنی",
              }}
            />
          </FormSection>

          {/* Location */}
          <FormSection title="اطلاعات مکانی">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormSelect
                id="province"
                label="استان"
                placeholder="استان را انتخاب کنید"
                options={provinces}
                value={watchedValues.province}
                onValueChange={(value) => setValue("province", value)}
                error={errors.province?.message}
              />
              <FormField
                id="city"
                label="شهر"
                error={errors.city?.message}
                inputProps={{
                  ...register("city"),
                  placeholder: "نام شهر",
                }}
              />
            </div>
          </FormSection>

          {/* Visit Info */}
          <FormSection title="اطلاعات بازدید">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormSelect
                id="visitPurpose"
                label="هدف از بازدید"
                placeholder="انتخاب کنید"
                options={visitPurposes}
                value={watchedValues.visitPurpose}
                onValueChange={(value) => setValue("visitPurpose", value)}
                error={errors.visitPurpose?.message}
              />
              <FormSelect
                id="referralSource"
                label="نحوه آشنایی با نمایشگاه"
                placeholder="انتخاب کنید"
                options={referralSources}
                value={watchedValues.referralSource || ""}
                onValueChange={(value) => setValue("referralSource", value)}
              />
            </div>
          </FormSection>
          <FormSection title="توضیحات">
            <div className="space-y-2">
              <Label htmlFor="description">توضیحات تکمیلی (اختیاری)</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="در صورت نیاز توضیحات تکمیلی خود را وارد کنید..."
                className="min-h-[100px] text-right"
              />
              {errors.description && (
                <p className="text-sm text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>
          </FormSection>

          {/* Submit */}
          <Button
            type="submit"
            size="lg"
            className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 transition-all duration-300 transform hover:scale-[1.02]"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="ml-2 h-5 w-5 animate-spin" />
                در حال ارسال...
              </>
            ) : (
              <>
                <Send className="ml-2 h-5 w-5" />
                ثبت اطلاعات
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 border-b pb-2">
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
