import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle } from "lucide-react"

export function AboutSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="mx-auto grid max-w-5xl gap-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-purple-100 px-3 py-1 text-sm dark:bg-purple-800">About</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Learn More About Our Project
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover the vision, technology, and team behind our Solana airdrop project.
              </p>
            </div>
          </div>
          <Tabs defaultValue="project" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="project">Project</TabsTrigger>
              <TabsTrigger value="tokenomics">Tokenomics</TabsTrigger>
              <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            </TabsList>
            <TabsContent value="project">
              <Card>
                <CardHeader>
                  <CardTitle>About the Project</CardTitle>
                  <CardDescription>Our vision and mission</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    Our Solana airdrop project aims to revolutionize decentralized finance by providing a seamless,
                    user-friendly platform for token distribution and community building. Built on the Solana
                    blockchain, we leverage its high-speed, low-cost infrastructure to deliver an exceptional user
                    experience.
                  </p>
                  <p>
                    The project was founded in 2025 by President Donald Trump team of blockchain enthusiasts and DeFi experts with a shared
                    vision of making cryptocurrency more accessible to everyone. Our airdrop is just the beginning of a
                    comprehensive ecosystem that will include staking, governance, and more.
                  </p>
                  <div className="grid gap-2">
                    <h3 className="text-lg font-semibold">Key Features</h3>
                    <ul className="grid gap-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>Lightning-fast transactions on Solana</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>Minimal fees compared to Ethereum-based alternatives</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>Community-governed development roadmap</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <span>Transparent tokenomics with fair distribution</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="tokenomics">
              <Card>
                <CardHeader>
                  <CardTitle>Tokenomics</CardTitle>
                  <CardDescription>Token distribution and economics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>Our token has a total supply of 100 million tokens, distributed as follows:</p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Airdrop</div>
                      <div className="mt-1 text-2xl font-bold">20%</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        20 million tokens distributed to eligible wallets
                      </div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Team & Advisors</div>
                      <div className="mt-1 text-2xl font-bold">15%</div>
                      <div className="mt-1 text-xs text-muted-foreground">15 million tokens with 2-year vesting</div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Ecosystem Growth</div>
                      <div className="mt-1 text-2xl font-bold">25%</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        25 million tokens for partnerships and development
                      </div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Treasury</div>
                      <div className="mt-1 text-2xl font-bold">20%</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        20 million tokens for long-term sustainability
                      </div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Liquidity</div>
                      <div className="mt-1 text-2xl font-bold">10%</div>
                      <div className="mt-1 text-xs text-muted-foreground">10 million tokens for DEX liquidity</div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm font-medium">Community Rewards</div>
                      <div className="mt-1 text-2xl font-bold">10%</div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        10 million tokens for staking and governance rewards
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="roadmap">
              <Card>
                <CardHeader>
                  <CardTitle>Roadmap</CardTitle>
                  <CardDescription>Our development timeline</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">Q1</span>
                        </div>
                        <div className="h-full w-px bg-border"></div>
                      </div>
                      <div className="space-y-1 pb-8">
                        <h3 className="font-semibold">Phase 1: Launch</h3>
                        <p className="text-sm text-muted-foreground">
                          Initial token distribution via airdrop, website launch, and community building.
                        </p>
                        <div className="mt-2 flex items-center text-xs text-green-600 dark:text-green-400">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Completed
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">Q2</span>
                        </div>
                        <div className="h-full w-px bg-border"></div>
                      </div>
                      <div className="space-y-1 pb-8">
                        <h3 className="font-semibold">Phase 2: Ecosystem Development</h3>
                        <p className="text-sm text-muted-foreground">
                          DEX listings, staking platform launch, and partnership announcements.
                        </p>
                        <div className="mt-2 flex items-center text-xs text-amber-600 dark:text-amber-400">
                          In Progress
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">Q3</span>
                        </div>
                        <div className="h-full w-px bg-border"></div>
                      </div>
                      <div className="space-y-1 pb-8">
                        <h3 className="font-semibold">Phase 3: Governance</h3>
                        <p className="text-sm text-muted-foreground">
                          DAO launch, governance portal, and community voting on project direction.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                          <span className="text-sm font-bold text-purple-700 dark:text-purple-300">Q4</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold">Phase 4: Expansion</h3>
                        <p className="text-sm text-muted-foreground">
                          Cross-chain integration, additional product offerings, and ecosystem expansion.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
