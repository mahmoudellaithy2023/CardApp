import React, { useState } from "react";
import usersData from "./componant/users.json";

export default function UsersList() {
  const [search, setSearch] = useState("");
  const [filterUsers, setFilterUsers] = useState(usersData);

  const handleSearch = () => {
    const results = usersData.filter((user) =>
      user.email.toLowerCase().includes(search.toLowerCase())
    );
    setFilterUsers(results);
  };

  const handleReset = () => {
    setSearch("");
    setFilterUsers(usersData);
  };

  return (
    <div className="p-6">
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border p-2 rounded-lg"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Search
        </button>
        {search && (
          <button
            onClick={handleReset}
            className="bg-gray-400 text-white px-4 py-2 rounded-lg"
          >
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filterUsers.length > 0 ? (
          filterUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow p-6 text-center"
            >
              <img
                src={user.image}
                alt={user.firstName}
                className="w-20 h-20 object-cover rounded-full mx-auto mb-3"
              />

              <h2 className="text-lg font-semibold">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-sm text-gray-500">{user.username}</p>
              <p className="text-sm text-gray-600"> {user.email}</p>
              <p className="text-sm text-gray-600"> {user.phone}</p>
              <p className="text-sm text-gray-600"> {user.birthDate}</p>

              <span
                className={`mt-3 inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  user.role === "admin"
                    ? "bg-red-500 text-white"
                    : user.role === "moderator"
                    ? "bg-yellow-400 text-black"
                    : "bg-green-500 text-white"
                }`}
              >
                {user.role}
              </span>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}
