"use client"

import { useEffect, useMemo, useState } from "react"
import { TicketCalendar, type TicketCalendarItem } from "@/components/shared/ticket-calendar"
import { getHrTicketsForCurrentUser } from "@/lib/hrTickets"

type HrCalendarTicket = {
  id: string
  title: string
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "REJECTED"
  priority: "LOW" | "HIGH" | "CRITICAL"
  createdAt: string
  createdBy?: { name: string }
}

export default function CalendarPage() {
  const [tickets, setTickets] = useState<HrCalendarTicket[]>([])

  useEffect(() => {
    getHrTicketsForCurrentUser<HrCalendarTicket>()
      .then((response) => setTickets(response))
      .catch(() => setTickets([]))
  }, [])

  const items = useMemo<TicketCalendarItem[]>(
    () => tickets.map((ticket) => ({
      id: ticket.id,
      title: ticket.title || "Untitled Ticket",
      status: ticket.status,
      priority: ticket.priority,
      createdAt: ticket.createdAt,
      createdByName: ticket.createdBy?.name || "Unknown",
    })),
    [tickets],
  )

  return (
    <TicketCalendar
      title="Calendar"
      subtitle="HR ticket activity overview"
      tickets={items}
      emptyDayText="No tickets on this day"
    />
  )
}
