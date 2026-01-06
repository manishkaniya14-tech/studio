
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save } from "lucide-react";
import { branches as initialBranches, type Branch } from "@/lib/data";

export default function SaveChangesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [updatedBranches, setUpdatedBranches] = useState<Branch[] | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    const storedBranches = localStorage.getItem('updatedBranches');
    if (storedBranches) {
      const parsedBranches: Branch[] = JSON.parse(storedBranches);
      setUpdatedBranches(parsedBranches);
      // Simple string comparison to check for changes
      if (JSON.stringify(parsedBranches) !== JSON.stringify(initialBranches)) {
          setHasChanges(true);
      }
    }
  }, []);

  const handleConfirmSave = () => {
    // In a real application, you would make an API call here to save the data.
    // For this simulation, we'll just show a toast and navigate back.
    // The data change isn't actually persisted in the source file.
    toast({
      title: "Changes Saved!",
      description: "The branch information has been updated.",
    });
    localStorage.removeItem('updatedBranches');
    router.push("/admin/dashboard/branches");
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <Button variant="ghost" onClick={() => router.push('/admin/dashboard/branches')} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Manage Branches
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Confirm Changes</CardTitle>
          <CardDescription>
            Review the changes below. Clicking confirm will simulate saving these changes permanently.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {hasChanges ? (
                <div>
                    <h3 className="font-semibold mb-2">Updated branch data:</h3>
                    <pre className="bg-muted p-4 rounded-lg text-sm overflow-auto max-h-96">
                        {updatedBranches && JSON.stringify(updatedBranches, null, 2)}
                    </pre>
                </div>
            ) : (
                <p>No changes detected.</p>
            )}
          <div className="flex justify-end">
            <Button onClick={handleConfirmSave} disabled={!hasChanges}>
              <Save className="mr-2 h-4 w-4" /> Confirm & Save All Changes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
