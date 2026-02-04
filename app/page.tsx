'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function MaintenancePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted px-4">
      <div className="flex flex-col items-center justify-center max-w-2xl gap-8 text-center">
        {/* Logo */}
        <div className="relative w-full max-w-sm h-auto">
          <Image
            src="/armada-logo.png"
            alt="ARMADA Credit Bureau Logo"
            width={600}
            height={200}
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        {/* Maintenance Message */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            This site is undergoing scheduled maintenance
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            We want to bring you improved features and better performance.
          </p>
        </div>

        {/* Animated Dots */}
        <div className="flex gap-2 justify-center">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
        </div>

        {/* Subscriber Login Prompt */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            Are you an existing subscriber? Please click here to login.
          </p>
          <a
            href="https://app.armadacrb.com/login.aspx"
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md shadow-sm hover:opacity-90"
            aria-label="Login for existing subscribers"
          >
            Member Login
          </a>
        </div>

        {/* Support Message */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="space-y-3 mb-4">
            <p className="text-sm text-muted-foreground">
              📍 29A, Lumumba Avenue, Kampala, Uganda
            </p>
            <p className="text-sm text-muted-foreground">
              📞 Toll Free line 0800280180
            </p>
            <p className="text-sm text-muted-foreground">
              📞 Office General line 0326301025
            </p>
            <p className="text-sm text-muted-foreground">
              ✉️ info@armadacrb.com | data@armadacrb.com
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            Thank you for your patience. We'll be back soon.
          </p>
        </div>
      </div>
    </main>
  );
}
