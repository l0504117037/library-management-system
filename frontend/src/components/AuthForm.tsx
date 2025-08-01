'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { useLibraryStore } from '@/store/libraryStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// קומפוננטת טופס אימות
export function AuthForm(): React.JSX.Element {
    const { login, signup } = useLibraryStore();
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('user@example.com');
    const [password, setPassword] = useState('password123');
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        try {
        if (isLoginView) {
            await login(email, password);
        } else {
            await signup(name, email, password);
        }
        } catch (err: any) {
        setError(err.message || 'An error occurred.');
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
        <Card className="w-[350px]">
            <CardHeader>
            <CardTitle>{isLoginView ? 'Login to Library' : 'Create an Account'}</CardTitle>
            
            </CardHeader>
            <CardContent>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-4">
                {!isLoginView && (
                    <Input placeholder="Name" value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
                )}
                <Input placeholder="Email" type="email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
                <Input placeholder="Password" type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
                {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                <Button type="submit" className="w-full">{isLoginView ? 'Login' : 'Sign Up'}</Button>
                <Button variant="link" type="button" onClick={() => setIsLoginView(!isLoginView)}>
                    {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </Button>
                </div>
            </form>
            </CardContent>
        </Card>
        </div>
    );
}