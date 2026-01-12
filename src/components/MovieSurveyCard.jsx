import { useState } from "react";
import { Card } from "@/components/ui/card";
import { validateMovieForm } from "../utils/validation";
import { SurveyHeader } from "./SurveyHeader";
import { SurveyForm } from "./SurveyForm";
import { SuccessResult } from "./SuccessResult";

function MovieSurveyCard() {
  // --- 1. States ---
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [isCheck, setIsCheck] = useState(false);

  // --- 2. Handlers ---
  const handleReset = () => {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setMessage("");
    setErrors({});
    setIsCheck(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateMovieForm(name, email, selectedMovie);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsCheck(true);
  };

  // --- 3. Render ---
  return (
    <div className="flex justify-center items-center min-h-screen w-full bg-[#e7ecf3] p-4">
      <Card className="w-full max-w-md pt-0 overflow-hidden shadow-xl border-none">
        <SurveyHeader />

        {!isCheck ? (
          <SurveyForm
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            selectedMovie={selectedMovie} setSelectedMovie={setSelectedMovie}
            message={message} setMessage={setMessage}
            errors={errors} setErrors={setErrors}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        ) : (
          <SuccessResult 
            data={{ name, email, selectedMovie, message }} 
            onReset={handleReset} 
          />
        )}
      </Card>
    </div>
  );
}

export default MovieSurveyCard;