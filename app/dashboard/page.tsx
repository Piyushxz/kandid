"use client";

import { useSession } from "@/lib/auth-client";
import { AppLayout } from "@/components/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Megaphone, TrendingUp, DollarSign } from "lucide-react";
export default function DashboardPage() {
  const { 
    data: session, 
    isPending, 
    error, 
    refetch 
  
  } = useSession()
  
  console.log({ session, isPending, error })
  if (isPending) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex h-full bg-gray-50">
        {/* Left Section */}
        <div className="w-1/2 p-6 bg-gray-50">
          {/* Campaigns Section */}
          <div className="mb-8">
            <div className="bg-white border rounded-lg h-64 p-4">
            <h2 className="text-xl font-semibold mb-4">Campaigns</h2>
            </div>
          </div>

          {/* LinkedIn Accounts Section */}
          <div>
            <div className="bg-white border rounded-lg h-64 p-4">
            <h2 className="text-xl font-semibold mb-4">LinkedIn Accounts</h2>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 p-6 ">
          <div className="bg-white border rounded-lg h-full">
            <h2 className="text-xl font-semibold p-4 pb-2">Recent Activity</h2>
            <div className="px-4 pb-4 h-full">
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
