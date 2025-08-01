'use client';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AddBookDialog } from "./AddBookDialog";

interface SearchControlsProps {
    searchTerm: string;
    onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClearSearch: () => void;
}

export function SearchControls({ searchTerm, onSearchChange, onClearSearch }: SearchControlsProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="relative flex items-center">
                <Input 
                    placeholder="Search by title..." 
                    value={searchTerm}
                    onChange={onSearchChange}
                    className="w-auto pr-8"
                />
                {searchTerm && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full"
                        onClick={onClearSearch}
                    >
                        X
                    </Button>
                )}
            </div>
            <AddBookDialog />
        </div>
    );
}