import { CardHeader, CardTitle } from "@/components/ui/card";
import { Clapperboard } from "lucide-react";

export function SurveyHeader() {
  return (
    <CardHeader className="flex flex-row h-20 items-center gap-2 bg-gradient-to-r from-purple-700 to-indigo-600 rounded-t-xl text-white">
      <Clapperboard />
      <CardTitle>Movie Survey</CardTitle>
    </CardHeader>
  );
}