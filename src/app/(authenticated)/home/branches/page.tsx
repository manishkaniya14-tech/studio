
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { branches, Branch } from "@/lib/data";
import { Building, Phone, MapPin, Hash, Search, Map, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import BranchBusyChart from "@/components/features/branch-busy-chart";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function BranchesPage() {
    const router = useRouter();
    const { translations } = useLanguage();
    const [searchQuery, setSearchQuery] = React.useState("");

    const filteredBranches = branches.filter(branch =>
        branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <Link href="/home" passHref>
                <Button variant="ghost" className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> {translations.backtohome}
                </Button>
            </Link>
            <div>
                <h2 className="text-2xl font-bold font-headline">{translations.branches}</h2>
                <p className="text-muted-foreground">{translations.branchesdescription}</p>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder={translations.searchbranchplaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                {filteredBranches.map((branch) => (
                    <Card key={branch.id}>
                        <CardHeader>
                            <div className="flex items-start gap-4">
                                <Building className="w-8 h-8 text-primary mt-1" />
                                <div>
                                    <CardTitle className="font-headline">{branch.name}</CardTitle>
                                    <CardDescription>{translations.branchdetails}</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 mt-1 text-muted-foreground" />
                                    <span className="flex-1">{branch.address}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Hash className="w-4 h-4 text-muted-foreground" />
                                    <span>{translations.ifsccode}: {branch.ifsc}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 text-muted-foreground" />
                                    <span>{translations.phonenumber}: {branch.phone}</span>
                                </div>
                            </div>
                            <Link href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.address)}`} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" className="w-full">
                                    <Map className="mr-2 h-4 w-4" />
                                    {translations.getdirections}
                                </Button>
                            </Link>
                            <Separator />
                            <div>
                                <h4 className="font-semibold mb-2 text-sm">{translations.busytimes}</h4>
                                <div className="h-40 w-full">
                                    <BranchBusyChart data={branch.busyHours} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                 {filteredBranches.length === 0 && (
                    <p className="text-muted-foreground col-span-full text-center">{translations.nobranchesfound}</p>
                )}
            </div>
        </div>
    );
}
