import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">
        Support Dashboard
      </Link>

      <div className="flex items-center space-x-4">
        {!session ? (
          <button
            onClick={() => signIn()}
            className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
        ) : (
          <>
            {session.user.role === "CUSTOMER" && (
              <Link href="/customer/dashboard">Customer Dashboard</Link>
            )}
            {session.user.role === "AGENT" && (
              <Link href="/agent/dashboard">Agent Dashboard</Link>
            )}
            {session.user.role === "MANAGER" && (
              <Link href="/admin/dashboard">Admin Dashboard</Link>
            )}
            <button
              onClick={() => signOut()}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
