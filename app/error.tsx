"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to Sentry
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-black px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-[#ef4444]/10 text-[#ef4444] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
        <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
      </div>
      <h2 className="font-heading text-2xl font-bold text-white mb-3">Something went wrong!</h2>
      <p className="text-[#888] mb-8 max-w-[400px]">
        We encountered an unexpected error while processing your request. Our technical team has been notified.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] text-black font-heading font-bold rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_3px_0_#8a6a00,_0_4px_12px_rgba(0,0,0,0.4)] transition-all hover:translate-y-[-1px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),_0_4px_0_#8a6a00,_0_8px_20px_rgba(0,0,0,0.5)]"
      >
        Try again
      </button>
    </div>
  );
}
