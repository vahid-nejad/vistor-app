// app/admin/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/export", {
        headers: { Authorization: `Bearer ${password}` },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `visitors_${new Date().toISOString().split("T")[0]}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);

      toast.success("فایل با موفقیت دانلود شد");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطا در دریافت فایل");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="text-center">خروجی گرفتن از اطلاعات</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="password"
              placeholder="رمز عبور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10"
            />
          </div>

          <Button
            onClick={handleExport}
            disabled={!password || loading}
            className="w-full"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin ml-2" />
            ) : (
              <Download className="w-5 h-5 ml-2" />
            )}
            دانلود فایل اکسل
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
