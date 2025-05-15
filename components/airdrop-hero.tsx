import { Button } from "@/components/ui/button"
import WalletConnectButton from "@/components/wallet-connect-button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function AirdropHero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Claim Your Solana Airdrop
              </h1>
              <p className="max-w-[600px] text-purple-100 md:text-xl">
                Connect your wallet and claim your tokens. Limited time offer for eligible wallets. Join the future of
                decentralized finance.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <div className="block sm:hidden">
                <WalletConnectButton />
              </div>
              <Link href="#about">
                <Button variant="outline" className="gap-1 bg-white/10 text-white border-white/20 hover:bg-white/20">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:gap-4">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-purple-400/20 p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-purple-200"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-sm text-purple-100">Zero gas fees</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-purple-400/20 p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-purple-200"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-sm text-purple-100">Instant claiming</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-purple-400/20 p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-purple-200"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-sm text-purple-100">Community governed</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative h-[300px] w-[300px] md:h-[400px] md:w-[400px] lg:h-[500px] lg:w-[500px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[80%] w-[80%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-70 blur-3xl" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[60%] w-[60%] rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-70 blur-xl" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[40%] w-[40%] rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-70 blur-lg" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-[20%] w-[20%] rounded-full bg-white opacity-90" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
