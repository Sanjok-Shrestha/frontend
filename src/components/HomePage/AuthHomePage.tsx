import axios from "axios";
import { useEffect, useState } from "react";
import MyInformation from "../../MyInformation";

export interface IAuthUserList {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  __v: number;
}

function AuthHomePage() {
  const [users, setUsers] = useState<IAuthUserList[]>([]);
  <p>Welcome to the Authenticated Users Page</p>
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    async function fetchData() {
      axios
        .get("http://localhost:3000/users/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          const userList: IAuthUserList[] = response?.data?.users || [];
          setUsers(userList);
        })
        .catch((error) => {
          console.log("error => ", error);
          const errors = error?.response?.data?.message || "An error occurred";
          alert(errors);
        });
    }

    fetchData();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-6 text-purple-700 text-center">Authenticated Users</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {users?.map((user, index) => (
            <button
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow text-left hover:bg-purple-100 transition cursor-pointer w-full"
              onClick={() => alert(`Clicked user: ${user.name}`)}
            >
              <MyInformation
                id={user?._id}
                name={user?.name}
                email={user?.email}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AuthHomePage;