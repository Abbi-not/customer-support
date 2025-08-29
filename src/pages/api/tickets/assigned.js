import { getSession } from "next-auth/react";
import prisma from "@/lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await getSession({ req });
  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (session.user.role !== "AGENT") {
    return res.status(403).json({ error: "Forbidden" });
  }

  try {
    const tickets = await prisma.ticket.findMany({
      where: { agentId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        customer: { select: { name: true, email: true } },
      },
    });

    return res.status(200).json(tickets);
  } catch (error) {
    console.error("Error fetching assigned tickets:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
