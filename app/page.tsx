"use client"
import { AuthModal } from "@/components/AuthModal";
import { useState } from "react";

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  return (
    <div className="">
      <AuthModal 
        open={true} 
        onOpenChange={setIsAuthModalOpen} 
      />
    </div>
  );
}
