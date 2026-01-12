import { CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CircleCheckBig, RefreshCw } from "lucide-react";

export function SuccessResult({ data, onReset }) {
  const resultItems = [
    { label: "ชื่อ", value: data.name },
    { label: "อีเมล", value: data.email },
    { label: "หนังที่เลือก", value: data.selectedMovie },
  ];

  return (
    <CardContent className="pt-6">
      <div className="rounded-lg bg-green-50 p-4 border border-green-200">
        <div className="text-lg font-medium text-green-800 flex items-center gap-2 mb-4">
          <CircleCheckBig />
          <span>ส่งแบบสำรวจสำเร็จ</span>
        </div>
        
        <div className="space-y-3">
          {resultItems.map((item) => (
            <div key={item.label} className="grid grid-cols-[120px_1fr] gap-2 text-left">
              <span className="font-semibold text-sm">{item.label}:</span>
              <span className="text-sm">{item.value}</span>
            </div>
          ))}
          
          <div className="pt-3 border-t border-green-200 text-left">
            <span className="font-semibold text-sm block mb-2">ความคิดเห็น:</span>
            <p className="text-sm bg-white p-3 rounded-md border border-green-100 italic">
              {data.message || "ไม่ได้ระบุความคิดเห็น"}
            </p>
          </div>
        </div>
      </div>
      
      <CardFooter className="flex justify-center mt-6 p-0">
        <Button onClick={onReset} className="cursor-pointer">
          <RefreshCw className="w-4 h-4 mr-2" /> ทำแบบสอบถามใหม่
        </Button>
      </CardFooter>
    </CardContent>
  );
}