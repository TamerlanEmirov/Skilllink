import {
  useUser,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
} from "@clerk/clerk-react";
import {
  MessageSquare,
  User,
  CalendarClock,
  Settings,
  ShieldCheck,
} from "lucide-react";

export default function Dashboard() {
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";

  if (!isAdmin) {
    return (
      <div className="text-center mt-20 text-xl text-gray-500">
        ❌ You do not have access to this page.
      </div>
    );
  }

  return (
    <>
      <SignedIn>
        <div className="max-w-4xl mx-auto mt-10 p-6">
          <div className="flex items-center gap-4 mb-10">
            <img
              src={user?.imageUrl}
              alt="avatar"
              className="w-16 h-16 rounded-full shadow-md"
            />
            <div>
              <h1 className="text-3xl font-semibold flex items-center gap-2">
                Admin Dashboard{" "}
                <ShieldCheck size={24} className="text-green-600" />
              </h1>
              <p className="text-gray-500">
                {user?.primaryEmailAddress.emailAddress}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/chat"
              className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition flex items-center gap-4 border border-gray-100"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 text-blue-600 rounded-xl">
                <MessageSquare size={28} />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Chat</h2>
                <p className="text-gray-500 text-sm">See all conversations</p>
              </div>
            </a>

            <a
              href="/mentors"
              className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition flex items-center gap-4 border border-gray-100"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-purple-100 text-purple-600 rounded-xl">
                <User size={28} />
              </div>
              <div>
                <h2 className="font-semibold text-lg">All Mentors</h2>
                <p className="text-gray-500 text-sm">Manage mentor list</p>
              </div>
            </a>

            <a
              href="/bookings"
              className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition flex items-center gap-4 border border-gray-100"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 text-green-600 rounded-xl">
                <CalendarClock size={28} />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Bookings</h2>
                <p className="text-gray-500 text-sm">
                  View all platform sessions
                </p>
              </div>
            </a>

            <a
              href="/profile"
              className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition flex items-center gap-4 border border-gray-100"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-orange-100 text-orange-600 rounded-xl">
                <Settings size={28} />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Profile / Settings</h2>
                <p className="text-gray-500 text-sm">Account management</p>
              </div>
            </a>
          </div>
        </div>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
