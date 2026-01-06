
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
import { feedbackSubmissions, type Feedback } from "@/lib/data";
import { useLanguage } from "@/context/language-context";

export default function FeedbackTable() {
  const { translations } = useLanguage();
  const [feedback, setFeedback] = React.useState<Feedback[]>([]);

  React.useEffect(() => {
    // Sort feedback by date, newest first
    const sortedFeedback = [...feedbackSubmissions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setFeedback(sortedFeedback);
  }, []);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{translations.date_feedback}</TableHead>
          <TableHead>{translations.citizenname}</TableHead>
          <TableHead>{translations.email}</TableHead>
          <TableHead className="w-[50%]">{translations.feedback_table}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {feedback.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.date}</TableCell>
            <TableCell className="font-medium">{item.citizenName}</TableCell>
            <TableCell>{item.email}</TableCell>
            <TableCell>{item.feedback}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
