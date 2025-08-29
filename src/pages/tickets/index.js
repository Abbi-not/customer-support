import { useEffect, useState } from "react";
import Link from "next/link";

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await fetch("/api/tickets/my-tickets");
        if (!res.ok) throw new Error("Failed to fetch tickets");

        const data = await res.json();
        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (loading) return <p className="p-8">Loading...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Tickets</h1>
        <Link href="/tickets/new">
          <span className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer">
            New Ticket
          </span>
        </Link>
      </div>

      {tickets.length === 0 ? (
        <p>No tickets yet. Create one!</p>
      ) : (
        <ul className="space-y-4">
          {tickets.map((ticket) => (
            <li
              key={ticket.id}
              className="border rounded p-4 shadow-sm hover:shadow-md"
            >
              <h2 className="font-semibold">{ticket.title}</h2>
              <p className="text-gray-600">{ticket.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Status:{" "}
                <span
                  className={
                    ticket.status === "OPEN"
                      ? "text-green-600"
                      : ticket.status === "IN_PROGRESS"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }
                >
                  {ticket.status}
                </span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
