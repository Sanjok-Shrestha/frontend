import { useEffect } from "react";
import { useForm } from "react-hook-form";

function ProfilePage() {
  const defaultValues = {
    name: "",
    bio: "",
    email: "",
    skills: "React,Node",
    config: {
      mode: "view",
    },
  };

  const methods = useForm({ defaultValues });
  const { watch, reset, setValue, register } = methods;

  useEffect(() => {
    // Fetch user profile from backend
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) return;
    async function fetchProfile() {
      try {
        const response = await fetch("http://localhost:3000/api/profile/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        const data = await response.json();
        reset({
          name: data.name || "",
          bio: data.bio || "",
          email: data.email || "",
          skills: data.skills || "",
          config: { mode: "view" },
        });
      } catch (err) {
        // fallback to empty/default values
        reset({
          name: "",
          bio: "",
          email: "",
          skills: "",
          config: { mode: "view" },
        });
      }
    }
    fetchProfile();
  }, [reset]);

  const data = watch();

  const OnClickEdit = () => {
    setValue("config.mode", "edit");
  };

  const GoBackButton = () => {
    setValue("config.mode", "view");
  };

  const onSubmitEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValue("config.mode", "view");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-purple-700 text-center">Profile Page</h1>
        {data?.config?.mode === "view" && (
          <button onClick={OnClickEdit} className="mb-6 w-full bg-purple-700 text-white py-2 rounded font-semibold hover:bg-purple-800 transition">Edit Profile</button>
        )}
        {data?.config?.mode === "view" && (
          <div className="space-y-3">
            <p className="text-lg"><span className="font-semibold text-gray-700">Name:</span> {data?.name}</p>
            <p className="text-lg"><span className="font-semibold text-gray-700">Email:</span> {data?.email}</p>
            <p className="text-lg"><span className="font-semibold text-gray-700">Bio:</span> {data?.bio}</p>
            <p className="text-lg"><span className="font-semibold text-gray-700">Skills:</span> {data?.skills}</p>
          </div>
        )}
        {data?.config?.mode === "edit" && (
          <form className="flex flex-col gap-4 mt-4" onSubmit={onSubmitEdit}>
            <input {...register("name")} placeholder="Name" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <input {...register("email")} placeholder="Email" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <textarea {...register("bio")} placeholder="Bio" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <input {...register("skills")} placeholder="Skills" className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <div className="flex gap-4 mt-2">
              <button type="button" onClick={GoBackButton} className="flex-1 bg-gray-300 text-gray-800 py-2 rounded font-semibold hover:bg-gray-400 transition">Go Back</button>
              <button type="submit" className="flex-1 bg-purple-700 text-white py-2 rounded font-semibold hover:bg-purple-800 transition">Update</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;