"use client"
import React from 'react'
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { User } from 'next-auth'
import { Button } from './ui/button';

const Navbar = () => {
    const { data: session } = useSession();
    const user: User | undefined = session?.user as User | undefined;
    const [open, setOpen] = React.useState(false);

    return (
        <nav className="bg-white/70 backdrop-blur sticky top-0 z-40 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-linear-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">FF</div>
                            <span className="text-lg font-semibold tracking-wide text-slate-900">Fed Feed</span>
                        </Link>

                        <div className="hidden md:flex items-center space-x-4">
                            <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">Home</Link>
                            {session && (
                                <Link href="/dashboard" className="text-sm text-slate-600 hover:text-slate-900">Dashboard</Link>
                            )}
                            <Link href="#" className="text-sm text-slate-600 hover:text-slate-900">About</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-3">
                            {session ? (
                                <>
                                    <span className="text-sm text-slate-700">Welcome, <span className="font-medium">{user?.username ?? user?.email}</span></span>
                                    <Button onClick={() => signOut()} className="ml-2">Logout</Button>
                                </>
                            ) : (
                                <Link href="/sign-in">
                                    <Button>Login</Button>
                                </Link>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                            aria-expanded={open}
                            aria-label="Toggle menu"
                        >
                            {open ? (
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu panel */}
            {open && (
                <div className="md:hidden border-t border-gray-200 bg-white/90 backdrop-blur">
                    <div className="px-4 pt-4 pb-3 space-y-1">
                        <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Home</Link>
                        {session && (
                            <Link href="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Dashboard</Link>
                        )}
                        <Link href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">About</Link>

                        <div className="pt-2 border-t border-gray-100">
                            {session ? (
                                <div className="px-3 py-2">
                                    <div className="text-sm text-slate-700">Signed in as</div>
                                    <div className="text-sm font-medium text-slate-900 truncate">{user?.username ?? user?.email}</div>
                                    <div className="mt-2">
                                        <Button onClick={() => signOut()} className="w-full">Logout</Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="px-3 py-2">
                                    <Link href="/sign-in">
                                        <Button className="w-full">Login</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
