import { useSession } from "next-auth/react";

export default function CustomerDashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (!session) {
    return <p>You must be signed in to view this page.</p>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Customer Dashboard</h1>
      <p>Welcome, {session.user?.name || "Customer"}!</p>
      <p>Role: {session.user?.role}</p>
    </div>
  );
}
 