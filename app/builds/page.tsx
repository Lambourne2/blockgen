"use client";

import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JobGrid } from "@/components/JobGrid";
import { useAuth } from "@/lib/hooks/useAuth";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BuildsPage() {
  const { user, loading } = useAuth();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // TODO: Fetch user's jobs from Firestore
    if (user) {
      console.log("Fetching jobs for user:", user.uid);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-ink-muted">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-semibold text-ink mb-4">
              Sign in to view your builds
            </h1>
            <p className="text-ink-muted mb-6">
              You need to be signed in to access this page
            </p>
            <Link href="/settings">
              <Button>Go to Settings</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl md:text-4xl font-semibold text-ink">
              My Builds
            </h1>
            <Link href="/">
              <Button variant="primary">New Build</Button>
            </Link>
          </div>
          <JobGrid jobs={jobs} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
