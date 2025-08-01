  'use client';

import { useLibraryStore } from "@/store/libraryStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LibraryHeader() {
    const { userProfile, logout } = useLibraryStore();

    if (!userProfile) return null; // לא מציגים כלום אם אין פרופיל

    return (
    <header className="flex flex-wrap justify-between items-center mb-8 gap-4">
            <div>
                <h1 className="text-4xl font-bold">Library Management System</h1>
                <p className="text-muted-foreground">Welcome, {userProfile.name}!</p>
                <div className="mt-2 flex items-center gap-2">
                    <Badge>You have {userProfile.borrowedCount} / 3 books borrowed</Badge>
                    {userProfile.isBorrowLimitReached && (
                        <p className="text-sm font-semibold text-red-500">* You have reached your borrowing limit</p>
                    )}
                </div>
            </div>
            <Button variant="outline" onClick={logout}>Logout</Button>
      </header>
//   
        );
}