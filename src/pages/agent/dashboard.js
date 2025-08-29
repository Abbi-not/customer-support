import { useEffect, useState } from "react";

export default function AgentDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await fetch("/api/tickets/assigned");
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
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Agent Dashboard</h1>

      {tickets.length === 0 ? (
        <p>No tickets assigned yet.</p>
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
                Customer: {ticket.customer?.name} ({ticket.customer?.email})
              </p>
              <p className="text-sm text-gray-500">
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
