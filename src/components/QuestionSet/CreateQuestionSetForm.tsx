import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm({ defaultValues });
  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = (data: QuestionSetForm) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        alert("Question Set Created Successfully");
      })
      .catch((err) => {});
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-xl">
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">Enter Title</label>
              <input {...register("title")} placeholder="Enter Title" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <CreateQuestions />
            <button type="submit" className="w-full bg-purple-700 text-white py-2 rounded font-semibold hover:bg-purple-800 transition">Create QuestionSet</button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-purple-700 mb-2">Questions</h2>
      {fields?.map((field, index) => {
        const RemoveQuestionHandler = () => {
          remove(index);
        };
        return (
          <div key={index} className="mb-4 p-4 border border-gray-200 rounded bg-gray-50">
            <input
              {...register(`questions.${index}.questionText`)}
              placeholder="Enter Questions"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500 mb-2"
            />
            <button type="button" onClick={RemoveQuestionHandler} className="bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500 font-semibold mb-2">Remove</button>
            <CreateChoices questionIndex={index} />
          </div>
        );
      })}
      <button type="button" onClick={AddQuestionHandler} className="w-full bg-purple-700 text-white py-2 rounded font-semibold hover:bg-purple-800 transition">Add Questions</button>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: fields?.length.toString(),
      text: "",
      correctAnswer: false,
    });
  };
  return (
    <div className="space-y-2 pl-4">
      {fields?.map((field, index) => {
        const RemoveChoiceHandler = () => {
          remove(index);
        };
        return (
          <div key={index} className="flex items-center gap-4 mb-2">
            <input
              type="checkbox"
              {...register(
                `questions.${questionIndex}.choices.${index}.correctAnswer`
              )}
              className="form-checkbox h-5 w-5 text-purple-600"
            />
            <input
              {...register(`questions.${questionIndex}.choices.${index}.text`)}
              placeholder="Enter Choice"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button type="button" onClick={RemoveChoiceHandler} className="bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500 font-semibold">Remove Choice</button>
          </div>
        );
      })}
      <button type="button" onClick={AddChoicesHandler} className="w-full bg-purple-700 text-white py-2 rounded font-semibold hover:bg-purple-800 transition">Add Choices</button>
    </div>
  );
}

export default CreateQuestionSetForm;