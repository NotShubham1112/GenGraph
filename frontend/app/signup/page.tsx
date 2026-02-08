"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LoginForm } from "@/components/login-form";

export default function SignupPage() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-background px-4 py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-sm flex flex-col gap-8"
            >
                <Link href="/" className="flex items-center gap-2 justify-center group">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                        <span className="text-white font-bold text-2xl">G</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-foreground">GenGraph</span>
                </Link>

                <LoginForm mode="signup" />
            </motion.div>
        </div>
    );
}
