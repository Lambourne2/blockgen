"use client";

import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/hooks/useAuth";
import { signInWithGoogle, signOut } from "@/lib/auth";

export default function SettingsPage() {
  const { user, loading } = useAuth();
  const [signingIn, setSigningIn] = useState(false);

  const handleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Sign in error:", error);
      alert("Failed to sign in. Please try again.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <section className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-8">
            Settings
          </h1>

          <div className="max-w-2xl space-y-8">
            {/* Authentication Section */}
            <div className="bg-card rounded-lg p-6 border border-card-border">
              <h2 className="text-xl font-semibold text-ink mb-4">
                Authentication
              </h2>
              
              {loading ? (
                <div className="text-ink-muted">Loading...</div>
              ) : user ? (
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-ink-muted mb-1">Email</div>
                    <div className="text-ink font-medium">{user.email}</div>
                  </div>
                  <div>
                    <div className="text-sm text-ink-muted mb-1">User ID</div>
                    <div className="text-xs text-ink-muted font-mono break-all">
                      {user.uid}
                    </div>
                  </div>
                  <Button variant="outline" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-ink-muted">
                    Sign in to save your builds and access them from any device.
                  </p>
                  <Button 
                    variant="primary" 
                    onClick={handleSignIn}
                    disabled={signingIn}
                  >
                    {signingIn ? "Signing In..." : "Sign In with Google"}
                  </Button>
                </div>
              )}
            </div>

            {/* API Usage Section */}
            {user && (
              <div className="bg-card rounded-lg p-6 border border-card-border">
                <h2 className="text-xl font-semibold text-ink mb-4">
                  API Usage
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Total Builds</span>
                    <span className="text-ink font-medium">0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">This Month</span>
                    <span className="text-ink font-medium">0</span>
                  </div>
                </div>
              </div>
            )}

            {/* Danger Zone */}
            {user && (
              <div className="bg-card rounded-lg p-6 border border-red-200">
                <h2 className="text-xl font-semibold text-red-600 mb-4">
                  Danger Zone
                </h2>
                <p className="text-ink-muted mb-4 text-sm">
                  Once you delete your account, there is no going back. This will permanently delete all your builds.
                </p>
                <Button 
                  variant="outline" 
                  className="text-red-600 border-red-300 hover:bg-red-50"
                  onClick={() => alert("Delete account functionality not yet implemented")}
                >
                  Delete Account
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
