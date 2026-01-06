
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LoaderCircle } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

export default function LoginForm() {
  const router = useRouter();
  const { translations } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("citizen@seva.gov");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    
    // In a real app, you'd validate credentials. Here, we just store the email.
    localStorage.setItem('userEmail', email);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      router.push('/home');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">{translations.email}</Label>
        <Input id="email" type="email" placeholder="name@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" required defaultValue="password" />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading && <LoaderCircle className="animate-spin mr-2" />}
        {isLoading ? translations.loggingin : translations.login}
      </Button>
    </form>
  );
}
