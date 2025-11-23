import { useUser, useClerk } from "@clerk/clerk-react";
import { LogOut } from "lucide-react";

export default function Profile() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-2xl shadow-xl">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img
          src="/your-logo.png"
          alt="Logo"
          className="w-20 h-20 rounded-full shadow"
        />
      </div>

      <h1 className="text-center text-2xl font-bold">
        {user?.firstName} {user?.lastName}
      </h1>

      <p className="text-center mt-2 text-gray-500">
        {user?.primaryEmailAddress?.emailAddress}
      </p>

      <div className="mt-8 space-y-3">
        <a
          className="block bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
          href="/chat"
        >
          💬 Chat
        </a>

        <a
          className="block bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
          href="/mentors"
        >
          👨‍🏫 Your Mentors
        </a>

        <a
          className="block bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition"
          href="/settings"
        >
          ⚙ Manage account
        </a>

        <button
          onClick={() => signOut()}
          className="w-full bg-red-500 text-white p-3 mt-4 rounded-xl hover:bg-red-600 transition flex justify-center items-center gap-2"
        >
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </div>
  );
}
