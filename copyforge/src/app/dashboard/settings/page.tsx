"use client";

import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  const { data: session } = useSession();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile */}
      <div className="rounded-xl border border-border p-6">
        <h2 className="font-semibold mb-4">Profile</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Name</label>
            <Input
              defaultValue={session?.user?.name || ""}
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email</label>
            <Input
              defaultValue={session?.user?.email || ""}
              disabled
              className="opacity-60"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Email cannot be changed
            </p>
          </div>
          <Button>Save Changes</Button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border border-destructive/30 p-6">
        <h2 className="font-semibold mb-2 text-destructive">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Permanently delete your account and all associated data
        </p>
        <Button variant="destructive">Delete Account</Button>
      </div>
    </div>
  );
}
