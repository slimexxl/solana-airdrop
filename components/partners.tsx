import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function Partners() {
  const partners = [
    {
      name: "Solana Foundation",
      logo: "/images/Solana.png",
      description: "Supporting the growth of the Solana ecosystem",
    },
    {
      name: "Phantom",
      logo: "/images/Phantom.png",
      description: "The friendly Solana wallet built for DeFi & NFTs",
    },
    {
      name: "Serum",
      logo: "/images/Serum.png",
      description: "Decentralized exchange and ecosystem",
    },
    {
      name: "Raydium",
      logo: "/images/Raydium.png",
      description: "Automated market maker and liquidity provider",
    },
    {
      name: "Orca",
      logo: "/images/Orca.png",
      description: "User-friendly DEX for the Solana blockchain",
    },
    {
      name: "Marinade Finance",
      logo: "/images/Marinade.svg",
      description: "Liquid staking protocol for Solana",
    },
  ]

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-purple-50 dark:bg-purple-950/10">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-purple-100 px-3 py-1 text-sm dark:bg-purple-800">Ecosystem</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Our Partners
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're proud to work with leading projects in the Solana ecosystem.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {partners.map((partner) => (
            <Card key={partner.name} className="overflow-hidden border-purple-100 dark:border-purple-900">
              <CardContent className="p-6">
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="flex h-20 w-full items-center justify-center rounded-lg bg-purple-50 p-4 dark:bg-purple-950/30">
                    <Image
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      width={200}
                      height={80}
                      className="h-auto max-h-12 w-auto"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{partner.name}</h3>
                    <p className="text-sm text-muted-foreground">{partner.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
