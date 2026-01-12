import { CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RefreshCw, Send } from "lucide-react";
import { movies } from "../constants/movies";

export function SurveyForm({
  name,
  setName,
  email,
  setEmail,
  selectedMovie,
  setSelectedMovie,
  message,
  setMessage,
  errors,
  setErrors,
  onSubmit,
  onReset,
}) {
  return (
    <form onSubmit={onSubmit}>
      <CardContent className="pb-6 space-y-4 text-left">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">ชื่อ</Label>
          <Input
            id="name"
            placeholder="กรุณากรอกชื่อของคุณ"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <span className="text-sm text-red-500">{errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">อีเมล</Label>
          <Input
            id="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            className={errors.email ? "border-red-500" : ""}
          />
          {errors.email && (
            <span className="text-sm text-red-500">{errors.email}</span>
          )}
        </div>

        {/* Radio Group */}
        <div className="space-y-2">
          <Label>เลือกหนังที่คุณชอบ</Label>
          <RadioGroup
            value={selectedMovie}
            onValueChange={(val) => {
              setSelectedMovie(val);
              if (errors.selectedMovie)
                setErrors({ ...errors, selectedMovie: "" });
            }}
            className="gap-4" // เพิ่มระยะห่างระหว่างแต่ละตัวเลือก
          >
            {movies.map((movie) => {
              return (
                <div className="flex items-start space-x-3" key={movie.title}>
                  <RadioGroupItem
                    value={movie.title}
                    id={movie.title}
                    className="mt-1"
                  />

                  <div className="flex flex-col">
                    <Label
                      htmlFor={movie.title}
                      className="text-base font-medium leading-none cursor-pointer"
                    >
                      {movie.title}{" "}
                      <span className="text-gray-500 font-normal">
                        ({movie.year})
                      </span>
                    </Label>

                    <Label
                      htmlFor={movie.title}
                      className="text-sm text-gray-400 mt-1 font-normal cursor-pointer"
                    >
                      Director: {movie.director}
                    </Label>
                  </div>
                </div>
              );
            })}
          </RadioGroup>
          {errors.selectedMovie && (
            <span className="text-sm text-red-500">{errors.selectedMovie}</span>
          )}
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message">ความคิดเห็นเกี่ยวกับหนัง</Label>
          <Textarea
            id="message"
            placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      </CardContent>

      <CardFooter className="flex justify-around gap-2">
        <Button type="button" variant="outline" className="cursor-pointer" onClick={onReset}>
          <RefreshCw className="w-4 h-4 mr-2" /> รีเซ็ต
        </Button>
        <Button
          type="submit"
          className="bg-gradient-to-r from-purple-700 to-indigo-600 text-white cursor-pointer"
        >
          <Send className="w-4 h-4 mr-2" /> ส่งแบบสำรวจ
        </Button>
      </CardFooter>
    </form>
  );
}
