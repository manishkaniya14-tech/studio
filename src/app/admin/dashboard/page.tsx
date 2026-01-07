
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ServiceRequestsTable from "@/components/features/service-requests-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogOut, Building, ArrowLeft, Files } from "lucide-react";
import FeedbackTable from "@/components/features/feedback-table";
import { useLanguage } from "@/context/language-context";

export default function AdminDashboardPage() {
  const { translations } = useLanguage();
  return (
    <div className="min-h-screen bg-transparent">
      <header className="bg-background border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-headline">{translations.admindashboard}</h1>
        <div className="flex items-center gap-4">
          <Link href="/" passHref>
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {translations.backtohome_admin}
            </Button>
          </Link>
          <Link href="/admin/dashboard/applications">
              <Button variant="outline">
                  <Files className="mr-2 h-4 w-4"/>
                  View Applications
              </Button>
          </Link>
          <Link href="/admin/dashboard/branches">
              <Button variant="outline">
                  <Building className="mr-2 h-4 w-4"/>
                  {translations.managebranches}
              </Button>
          </Link>
          <Link href="/">
              <Button variant="ghost">
                  <LogOut className="mr-2 h-4 w-4"/>
                  {translations.logout_admin}
              </Button>
          </Link>
        </div>
      </header>
      <main className="p-4 sm:p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Application Management</CardTitle>
             <CardDescription>
              Review and manage loan and scheme applications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/dashboard/applications">
                <Button>View All Applications</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{translations.servicerequests}</CardTitle>
            <CardDescription>
              {translations.servicerequests_desc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ServiceRequestsTable />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{translations.userfeedback}</CardTitle>
            <CardDescription>
              {translations.userfeedback_desc}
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
