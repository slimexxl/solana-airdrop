"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyIcon, CheckIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WalletState {
  connected: boolean;
  walletAddress: string | null;
}

const useWallet = (): WalletState => {
  // Mock implementation - replace with actual wallet provider
  return { connected: false, walletAddress: null };
};

export default function WalletConnectButton() {
  const { connected, walletAddress } = useWallet();
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (copied) {
      const timeout = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timeout);
    }
  }, [copied]);

  const copyAddress = () => {
    if (walletAddress) {
      window.navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      toast({
        title: "Address copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  if (connected && walletAddress) {
    return (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="h-9 gap-2"
          onClick={copyAddress}
        >
          {copied ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
          <span>{formatAddress(walletAddress)}</span>
        </Button>
      </div>
    );
  }

  return null;
}
