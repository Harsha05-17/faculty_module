"use client";
import BaseLayout from "@/components/BaseLayout";
import { Card, Button, Input } from "@/components/ui";

export default function AcademicPage() {
  return (
    <BaseLayout title="Academics">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold mb-2 text-primary">Academic Assignment & Tasks</h1>
          <p className="text-muted-foreground mb-4">Course Allocation, Timetable Sync, Attendance Manager, Mark Entry, Leave Portal, Announcements, Upload Center, Feedback Analytics.</p>
          <div className="flex gap-2">
            <Button variant="default">Upload Assignment</Button>
            <Button variant="outline">View Timetable</Button>
          </div>
        </Card>
        <Card className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-primary">Quick Actions</h2>
          <Input placeholder="Search Academic Tasks..." className="mb-2" />
          <div className="flex flex-col gap-2">
            <Button variant="ghost">Course Allocation</Button>
            <Button variant="ghost">Attendance Manager</Button>
            <Button variant="ghost">Mark Entry</Button>
            <Button variant="ghost">Leave Portal</Button>
            <Button variant="ghost">Announcements</Button>
            <Button variant="ghost">Upload Center</Button>
            <Button variant="ghost">Feedback Analytics</Button>
          </div>
        </Card>
      </div>
    </BaseLayout>
  );
}
