
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ServiceRequestsTable from "@/components/features/service-requests-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogOut } from "lucide-react";
import FeedbackTable from "@/components/features/feedback-table";

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-secondary/50">
      <header className="bg-background border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-headline">Admin Dashboard</h1>
        <Link href="/admin/login">
            <Button variant="ghost">
                <LogOut className="mr-2 h-4 w-4"/>
                Logout
            </Button>
        </Link>
      </header>
      <main className="p-4 sm:p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Service Requests</CardTitle>
            <CardDescription>
              Manage and review service requests. Requests from senior citizens are prioritized.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ServiceRequestsTable />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>User Feedback</CardTitle>
            <CardDescription>
              Review feedback submitted by users.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FeedbackTable />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
