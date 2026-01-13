
"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminRequests, type ServiceRequest, loanTypes, schemes } from "@/lib/data";
import { ArrowLeft, Check, X, Clock, Download, Volume2, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { extractTextFromImage } from "@/ai/flows/extract-text-from-image";
import { useVoice } from "@/context/voice-context";


export default function AdminApplicationsPage() {
  const router = useRouter();
  const { translations } = useLanguage();
  const { toast } = useToast();
  const { speakPageTitle } = useVoice();
  const [applications, setApplications] = React.useState<ServiceRequest[]>([]);
  const [_, setForceRender] = React.useState(0);
  const [readingDoc, setReadingDoc] = React.useState<string | null>(null);

  React.useEffect(() => {
    const filteredAndSortedApps = [...adminRequests]
      .filter(
        (request) =>
          request.service.startsWith("Loan Application:") ||
          request.service.startsWith("Scheme Application:")
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setApplications(filteredAndSortedApps);
  }, []);

  const handleStatusChange = (appId: string, newStatus: ServiceRequest['status']) => {
    const appIndex = adminRequests.findIndex(app => app.id === appId);
    if(appIndex !== -1) {
        adminRequests[appIndex].status = newStatus;
    }
    setForceRender(v => v + 1); // Force re-render
  };

  const handleReadDocument = async (docTitle: string, imageUrl: string) => {
    setReadingDoc(docTitle);
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
            const base64data = reader.result as string;
            
            toast({ title: "Extracting text from document...", description: "Please wait while we process the image."});
            const { text } = await extractTextFromImage({ imageDataUri: base64data });

            if (text) {
                toast({ title: "Reading document aloud.", description: docTitle });
                speakPageTitle(text);
            } else {
                toast({ title: "No text found", description: "Could not find any text to read in the document.", variant: "destructive" });
            }
        };
    } catch (error) {
        console.error("Error reading document:", error);
        toast({
            title: "Error Reading Document",
            description: "Could not process the document image for reading.",
            variant: "destructive",
        });
    } finally {
        setReadingDoc(null);
    }
  };

  const getStatusVariant = (status: ServiceRequest["status"]) => {
    switch (status) {
      case "Approved": return "default";
      case "Pending": return "secondary";
      case "Rejected": return "destructive";
    }
  };
  
  const extractApplicationName = (service: string) => {
    return service.replace("Loan Application: ", "").replace("Scheme Application: ", "");
  }

  const findApplicationDetails = (service: string) => {
    const appName = extractApplicationName(service);
    if (service.startsWith("Loan Application:")) {
      return loanTypes.find(l => l.title === appName);
    }
    if (service.startsWith("Scheme Application:")) {
      return schemes.find(s => s.title === appName);
    }
    return undefined;
  }
  
  const DocumentCard = ({ title, imageUrl }: { title: string, imageUrl: string }) => {
    const isReading = readingDoc === title;
    return (
        <Card>
            <CardHeader className="p-2">
                <Image src={imageUrl} alt={title} width={600} height={400} className="rounded-md" />
            </CardHeader>
            <CardContent className="p-2 pt-0 flex justify-between items-center">
                <p className="text-sm font-medium">{title}</p>
                <div className="flex items-center gap-1">
                    <Button size="sm" variant="ghost" onClick={() => handleReadDocument(title, imageUrl)} disabled={!!readingDoc}>
                        {isReading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin"/> : <Volume2 className="mr-2 h-4 w-4"/>}
                        {isReading ? "Reading..." : "Read"}
                    </Button>
                    <Button size="sm" variant="ghost"><Download className="mr-2 h-4 w-4"/> Download</Button>
                </div>
            </CardContent>
        </Card>
    );
  };

  return (
    <div className="min-h-screen bg-transparent">
      <header className="bg-background border-b p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold font-headline">Application Review</h1>
        <Button variant="ghost" onClick={() => router.push("/admin/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {translations.backtodashboard}
        </Button>
      </header>
      <main className="p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Loan & Scheme Applications</CardTitle>
            <CardDescription>
              Review details and documents for all submitted applications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {applications.map((app) => (
                <AccordionItem value={app.id} key={app.id}>
                  <AccordionTrigger>
                    <div className="flex justify-between items-center w-full pr-4">
                      <div className="flex-1 text-left">
                        <p className="font-semibold">{extractApplicationName(app.service)}</p>
                        <p className="text-sm text-muted-foreground">{app.citizenName} ({app.age})</p>
                      </div>
                      <div className="flex-1 text-center">{new Date(app.date).toLocaleDateString()}</div>
                      <div className="flex-1 text-right">
                         <Badge variant={getStatusVariant(app.status)}>{app.status}</Badge>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-semibold text-lg mb-4">Application Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                        <p><strong>Request ID:</strong> {app.id}</p>
                        <p><strong>Citizen:</strong> {app.citizenName} (Age: {app.age})</p>
                        <p><strong>Service:</strong> {app.service}</p>
                         <p><strong>Date Submitted:</strong> {new Date(app.date).toLocaleDateString()}</p>
                      </div>
                      
                      <h5 className="font-semibold text-md mb-2">Uploaded Documents</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <DocumentCard title="PAN Card" imageUrl="https://placehold.co/600x400/EEE/31343C?text=PAN+Card" />
                        <DocumentCard title="Aadhar Card" imageUrl="https://placehold.co/600x400/EEE/31343C?text=Aadhar+Card" />
                        <DocumentCard title="Income Proof" imageUrl="https://placehold.co/600x400/EEE/31343C?text=Income+Proof" />
                      </div>

                       <div className="mt-6 flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleStatusChange(app.id, 'Pending')} disabled={app.status === 'Pending'}>
                          <Clock className="mr-2 h-4 w-4" /> Mark as Pending
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleStatusChange(app.id, 'Rejected')} disabled={app.status === 'Rejected'}>
                          <X className="mr-2 h-4 w-4" /> Reject
                        </Button>
                        <Button size="sm" onClick={() => handleStatusChange(app.id, 'Approved')} disabled={app.status === 'Approved'}>
                          <Check className="mr-2 h-4 w-4" /> Approve
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
               {applications.length === 0 && (
                 <p className="text-center text-muted-foreground py-8">No applications found.</p>
               )}
            </Accordion>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
