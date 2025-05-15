"use client"

import { useState } from "react"
import { useWallet } from "./wallet-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, AlertCircle, Loader2, Info } from "lucide-react"
import WalletConnectButton from "./wallet-connect-button"
import { checkEligibility, claimAirdrop } from "@/lib/airdrop-api"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export function AirdropClaim() {
  const { connected, walletAddress } = useWallet()
  const [isEligible, setIsEligible] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)
  const [isClaiming, setIsClaiming] = useState(false)
  const [claimed, setClaimed] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const { toast } = useToast()

  // Check if the connected wallet is eligible for the airdrop
  const checkAirdropEligibility = async () => {
    if (!walletAddress) return

    setIsChecking(true)
    setError(null)

    try {
      const eligible = await checkEligibility(walletAddress)
      setIsEligible(eligible)

      if (!eligible) {
        toast({
          title: "Not eligible",
          description: "Your wallet is not eligible for this airdrop",
          variant: "destructive",
        })
      }
    } catch (err) {
      console.error("Error checking eligibility:", err)
      setError("Failed to check eligibility. Please try again.")
      toast({
        title: "Error",
        description: "Failed to check eligibility. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsChecking(false)
    }
  }

  // Claim the airdrop tokens
  const handleClaimAirdrop = async () => {
    if (!walletAddress || !isEligible || !termsAccepted) return

    setIsClaiming(true)
    setError(null)

    try {
      const result = await claimAirdrop(walletAddress)

      if (result.success) {
        setClaimed(true)
        toast({
          title: "Airdrop claimed!",
          description: "Tokens have been sent to your wallet",
        })
      } else {
        throw new Error(result.message || "Failed to claim airdrop")
      }
    } catch (err: any) {
      console.error("Error claiming airdrop:", err)
      setError(err.message || "Failed to claim airdrop. Please try again.")
      toast({
        title: "Error",
        description: err.message || "Failed to claim airdrop. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsClaiming(false)
    }
  }

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-4xl bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Claim Your Tokens
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            Follow these simple steps to claim your airdrop tokens. Make sure your wallet is connected.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
          <div className="grid gap-6">
            <div className="grid gap-2">
              <h3 className="text-xl font-bold">How It Works</h3>
              <p className="text-muted-foreground">Claiming your airdrop is easy. Just follow these steps:</p>
            </div>
            <div className="grid gap-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-purple-100 border-purple-200 dark:bg-purple-950 dark:border-purple-800">
                  <span className="text-sm font-bold text-purple-700 dark:text-purple-300">1</span>
                </div>
                <div className="grid gap-1">
                  <h4 className="font-semibold">Connect Your Wallet</h4>
                  <p className="text-sm text-muted-foreground">
                    Connect your Solana wallet to check eligibility and claim tokens.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-purple-100 border-purple-200 dark:bg-purple-950 dark:border-purple-800">
                  <span className="text-sm font-bold text-purple-700 dark:text-purple-300">2</span>
                </div>
                <div className="grid gap-1">
                  <h4 className="font-semibold">Check Eligibility</h4>
                  <p className="text-sm text-muted-foreground">
                    We'll check if your wallet is eligible for the airdrop.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-purple-100 border-purple-200 dark:bg-purple-950 dark:border-purple-800">
                  <span className="text-sm font-bold text-purple-700 dark:text-purple-300">3</span>
                </div>
                <div className="grid gap-1">
                  <h4 className="font-semibold">Sign Transaction</h4>
                  <p className="text-sm text-muted-foreground">
                    A small fee of 0.05 SOL is required to process your claim. This helps prevent spam and ensures
                    network security.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-purple-100 border-purple-200 dark:bg-purple-950 dark:border-purple-800">
                  <span className="text-sm font-bold text-purple-700 dark:text-purple-300">4</span>
                </div>
                <div className="grid gap-1">
                  <h4 className="font-semibold">Claim Tokens</h4>
                  <p className="text-sm text-muted-foreground">
                    If eligible, claim your tokens with a single click after signing the transaction.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-purple-50 p-4 dark:bg-purple-950/30 dark:border-purple-900">
              <p className="text-sm flex items-start gap-2">
                <Info className="h-4 w-4 mt-0.5 text-purple-600 dark:text-purple-400" />
                <span>
                  <strong>Note:</strong> The airdrop is only available for a limited time. Make sure to claim your
                  tokens before the deadline.
                </span>
              </p>
            </div>
          </div>

          <Card className="border-purple-100 dark:border-purple-900">
            <CardHeader className="bg-purple-50 dark:bg-purple-950/30 rounded-t-lg">
              <CardTitle>Airdrop Claim</CardTitle>
              <CardDescription>Connect your wallet and claim your tokens</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 pt-6">
              {!connected ? (
                <div className="flex flex-col items-center gap-4 py-8">
                  <p className="text-center text-muted-foreground">
                    Connect your wallet to check eligibility and claim tokens
                  </p>
                  <WalletConnectButton />
                </div>
              ) : (
                <>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">
                        {claimed ? "4/4" : isEligible ? "2/4" : "1/4"}
                      </span>
                    </div>
                    <Progress
                      value={claimed ? 100 : isEligible ? 50 : 25}
                      className="h-2"
                      indicatorClassName="bg-gradient-to-r from-purple-600 to-indigo-600"
                    />
                  </div>

                  {isEligible === null && !isChecking && !claimed && (
                    <Button
                      onClick={checkAirdropEligibility}
                      disabled={isChecking}
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    >
                      Check Eligibility
                    </Button>
                  )}

                  {isChecking && (
                    <Button disabled className="w-full">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Checking Eligibility
                    </Button>
                  )}

                  {isEligible === true && !claimed && !isClaiming && (
                    <div className="grid gap-4">
                      <div className="flex items-center gap-2 rounded-lg border bg-green-50 p-4 dark:bg-green-950/30 dark:border-green-900">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <p className="text-sm">Your wallet is eligible for the airdrop!</p>
                      </div>

                      <div className="rounded-lg border bg-amber-50 p-4 dark:bg-amber-950/30 dark:border-amber-900">
                        <p className="text-sm flex items-start gap-2">
                          <Info className="h-4 w-4 mt-0.5 text-amber-600 dark:text-amber-400" />
                          <span>
                            A small fee of 0.05 SOL is required to process your claim. This helps prevent spam and
                            ensures network security.
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="terms"
                          checked={termsAccepted}
                          onCheckedChange={(checked) => setTermsAccepted(checked === true)}
                        />
                        <Label htmlFor="terms" className="text-sm text-muted-foreground">
                          I agree to the{" "}
                          <Link href="#" className="text-purple-600 hover:underline dark:text-purple-400">
                            Terms & Conditions
                          </Link>{" "}
                          and understand the 0.05 SOL fee
                        </Label>
                      </div>

                      <Button
                        onClick={handleClaimAirdrop}
                        disabled={isClaiming || !termsAccepted}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                      >
                        Claim Airdrop
                      </Button>
                    </div>
                  )}

                  {isClaiming && (
                    <Button disabled className="w-full">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Claiming Airdrop
                    </Button>
                  )}

                  {isEligible === false && (
                    <div className="flex items-center gap-2 rounded-lg border bg-destructive/10 p-4">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <p className="text-sm">Your wallet is not eligible for this airdrop.</p>
                    </div>
                  )}

                  {claimed && (
                    <div className="grid gap-4">
                      <div className="flex items-center gap-2 rounded-lg border bg-green-50 p-4 dark:bg-green-950/30 dark:border-green-900">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <p className="text-sm">Airdrop successfully claimed!</p>
                      </div>
                      <p className="text-center text-sm text-muted-foreground">
                        Tokens have been sent to your wallet. They should appear shortly.
                      </p>
                    </div>
                  )}

                  {error && (
                    <div className="flex items-center gap-2 rounded-lg border bg-destructive/10 p-4 text-destructive">
                      <AlertCircle className="h-5 w-5" />
                      <p className="text-sm">{error}</p>
                    </div>
                  )}
                </>
              )}
            </CardContent>
            <CardFooter className="border-t px-6 py-4 bg-purple-50 dark:bg-purple-950/30 dark:border-purple-900 rounded-b-lg">
              <p className="text-xs text-muted-foreground">
                By claiming this airdrop, you agree to our terms and conditions. The 0.05 SOL fee is non-refundable.
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  )
}
