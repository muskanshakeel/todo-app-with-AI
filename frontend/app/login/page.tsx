'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authAPI } from '@/lib/api';
import { CheckCircle2, LogIn, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const data = await authAPI.login(formData.email, formData.password);
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('user', JSON.stringify(data.user));
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-white">
            <div className="mesh-background" />

            <div className="w-full max-w-md animate-in">
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
                        <div className="w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                            <CheckCircle2 className="text-gray-900 w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-gray-900">TodoFlow.</span>
                    </Link>
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back</h1>
                        <p className="text-gray-600 font-medium">Log in to continue your progress.</p>
                    </div>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-2xl border border-yellow-200 space-y-8 shadow-lg">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-600 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-600 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-11 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-all font-medium"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-600">Password</label>
                                <Link href="#" className="text-xs font-bold text-yellow-600 hover:text-yellow-700 transition-colors">Forgot?</Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-600 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-11 pr-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-all font-medium"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-premium w-full mt-2 py-3.5 text-base font-bold shadow-lg shadow-yellow-500/30"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Signing in...
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    <LogIn className="w-5 h-5" />
                                    Sign In
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="text-center pt-6 border-t border-gray-200">
                        <p className="text-sm text-gray-600 font-medium">
                            Don&apos;t have an account?{' '}
                            <Link href="/signup" className="text-yellow-600 hover:text-yellow-700 font-bold ml-1 inline-flex items-center gap-1 group/link">
                                Create one
                                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
