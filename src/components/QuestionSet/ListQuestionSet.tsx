import axios from "axios";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const Navigate = useNavigate();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      axios
        .get("http://localhost:3000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          setQuestionSet(response?.data?.questionSet);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
        });
    }

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-700">Loading...</p>
      </div>
    );
  }
  if (questionSets.length === 0)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-700">No question sets found.</p>
      </div>
    );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-6 text-purple-700 text-center">My Question Sets</h2>
        <ul className="space-y-4">
          {questionSets.map((question) => {
            const TakeQuizHandler = () => {
              Navigate(`/questionset/${question._id}/attempt`);
            };
            return (
              <li key={question._id} className="flex items-center justify-between p-4 border border-gray-200 rounded bg-gray-50">
                <p className="text-lg font-semibold text-gray-800">
                  <span className="text-purple-700">{question.title}</span> — {question.questionCount} questions
                </p>
                <button
                  onClick={TakeQuizHandler}
                  className="bg-purple-700 text-white px-4 py-2 rounded font-semibold hover:bg-purple-800 transition"
                >
                  Take Quiz
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default ListQuestionSet;