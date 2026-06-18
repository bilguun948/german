import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { lesenData } from "../data/lesenData";
import { useParams } from "react-router-dom";

export default function LesenTeil() {
  const { teil, ubung } = useParams();
  const navigate = useNavigate();
    const exercise = lesenData?.[teil]?.[ubung];
      if (!exercise) {
    return (
      <div className="text-center mt-10 text-red-500">
        Дасгал олдсонгүй
      </div>
    );
  }
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (qIndex, optIndex) => {
    const updated = [...selectedAnswers];
    updated[qIndex] = optIndex;
    setSelectedAnswers(updated);
  };

  const handleCheck = () => {
    setShowResult(true);
  };

  const score = exercise.questions.filter(
    (q, i) => q.answer === selectedAnswers[i]
  ).length;

  return (
    <div className="p-6 container mx-auto">
      <h1 className="text-4xl font-bold mb-4 text-center text-orange-400">
        {exercise.title}
      </h1>

      {exercise.content?.map((c, index) => (
        <div key={index} className="mb-4">
          {typeof c === "string" ? (
            <p className="mb-3 leading-7">{c}</p>
          ) : (
            Object.values(c).map((text, i) => (
              <p key={i} className="mb-3 leading-7">
                {text}
              </p>
            ))
          )}
        </div>
      ))}

      {exercise.questions?.map((q, index) => (
        <div
          key={index}
          className="py-3 px-5 border border-gray-400 mt-4 rounded-lg"
        >
          <p className="font-medium mb-2">{q.text}</p>

          {q.options.map((opt, i) => {
            const isCorrect = q.answer === i;
            const isSelected = selectedAnswers[index] === i;

            return (
              <label key={i} className="block py-1 cursor-pointer">
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={selectedAnswers[index] === i}
                  onChange={() => handleSelect(index, i)}
                  className="mr-2"
                />

                <span
                  className={
                    showResult
                      ? isCorrect
                        ? "text-green-600 font-bold"
                        : isSelected
                        ? "text-red-600"
                        : ""
                      : ""
                  }
                >
                  {opt}
                </span>
              </label>
            );
          })}
        </div>
      ))}

      {showResult && (
        <div className="mt-6 text-xl font-bold text-center">
          Оноо: {score}/{exercise.questions.length}
        </div>
      )}

      <div className="flex justify-center mt-6 gap-3">
        <button
          onClick={() => navigate("/lesen")}
          className="border border-orange-400 text-black text-xl px-8 py-2 rounded-lg"
        >
          <i className="fa-solid fa-arrow-left fa-xs mr-2"></i>
          Буцах
        </button>

        <button
          onClick={handleCheck}
          className="bg-orange-400 text-white text-xl px-8 py-2 rounded-lg"
        >
          Шалгах
        </button>
      </div>
    </div>
  );
}