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
            We'll be back soon
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            Our site is undergoing scheduled maintenance to bring you improved features and better performance.
          </p>
        </div>

        {/* Animated Dots */}
        <div className="flex gap-2 justify-center">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
        </div>

        {/* Support Message */}
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">
            Need to contact us? Send an email to support@armada.com
          </p>
          <p className="text-xs text-muted-foreground">
            Thank you for your patience. We'll be back online soon.
          </p>
        </div>
      </div>
    </main>
  );
}
