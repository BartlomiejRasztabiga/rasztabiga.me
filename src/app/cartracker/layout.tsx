import Link from "next/link";
import React from "react";

export default function CarTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const linkClass =
    "text-sm font-medium text-muted-foreground transition-colors hover:text-primary";

  return (
    <div className="container max-w-3xl">
      <nav className="my-6 flex gap-4">
        <span className="text-sm font-medium">CarTracker</span>
        <Link href="/cartracker/privacy" className={linkClass}>
          Privacy
        </Link>
        <Link href="/cartracker/support" className={linkClass}>
          Support
        </Link>
      </nav>
      <main className="prose prose-neutral mb-10 max-w-none">{children}</main>
    </div>
  );
}
