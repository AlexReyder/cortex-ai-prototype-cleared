import { redirect } from "next/navigation"

// Redirect /meetings/calendar to /meetings (main calendar view)
export default function MeetingsCalendarPage() {
  redirect("/meetings")
}
