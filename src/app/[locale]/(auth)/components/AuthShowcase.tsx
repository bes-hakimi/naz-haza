// src/app/[locale]/(auth)/components/AuthShowcase.tsx
"use client";

import { motion, type Variants } from "framer-motion";

interface AuthShowcaseProps {
    badge: string;
    title: string;
    description: string;
}

const float: Variants = {
    animate: {
        y: [0, -12, 0],
        rotate: [0, 2, 0],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: ["easeInOut", "easeInOut"],
        },
    },
};

const AuthShowcase = ({ badge, title, description }: AuthShowcaseProps) => {
    return (
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/40 bg-[linear-gradient(135deg,var(--color-primary-700)_0%,var(--color-primary-500)_35%,var(--color-secondary-500)_100%)] p-6 text-white shadow-[0_40px_100px_rgba(92,2,41,0.28)] sm:p-8 lg:min-h-[720px] lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_30%)]" />
            <div className="absolute right-[-4rem] top-[-3rem] h-40 w-40 rounded-full border border-white/20 bg-white/10 blur-sm" />
            <div className="absolute bottom-[-5rem] left-[-3rem] h-52 w-52 rounded-full border border-white/20 bg-white/10 blur-sm" />

            <motion.div
                variants={float}
                animate="animate"
                className="relative z-10"
            >
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] backdrop-blur">
                    {badge}
                </span>

                <h2 className="mt-6 max-w-md text-4xl font-black leading-tight sm:text-5xl">
                    {title}
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-8 text-white/85 sm:text-base">
                    {description}
                </p>
            </motion.div>

            <div className="relative z-10 mt-10 grid gap-4">
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, duration: 0.7 }}
                    className="ml-auto max-w-sm rounded-[1.75rem] border border-white/20 bg-white/10 p-5 backdrop-blur-xl"
                >
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">
                        Seamless
                    </p>
                    <p className="mt-2 text-lg font-semibold">
                        Motion-rich onboarding with elegant flow.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    className="max-w-sm rounded-[1.75rem] border border-white/20 bg-black/10 p-5 backdrop-blur-xl"
                >
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">
                        Premium
                    </p>
                    <p className="mt-2 text-lg font-semibold">
                        Built around your red-and-gold brand identity.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.7 }}
                    className="grid grid-cols-3 gap-3 pt-4"
                >
                    <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-4 text-center backdrop-blur">
                        <p className="text-2xl font-black">24/7</p>
                        <p className="mt-1 text-xs text-white/75">Access</p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-4 text-center backdrop-blur">
                        <p className="text-2xl font-black">Fast</p>
                        <p className="mt-1 text-xs text-white/75">Flow</p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-4 text-center backdrop-blur">
                        <p className="text-2xl font-black">Safe</p>
                        <p className="mt-1 text-xs text-white/75">Sign-in</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AuthShowcase;
