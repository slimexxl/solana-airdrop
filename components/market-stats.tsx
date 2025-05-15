"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown, ArrowUp, DollarSign, Users, Zap } from "lucide-react"

export function MarketStats() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-16 bg-white dark:bg-gray-950">
      <div className="container px-4 md:px-6">
        <div className="mx-auto grid max-w-5xl gap-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-purple-100 px-3 py-1 text-sm dark:bg-purple-800">
                Market Stats
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Token Performance
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Track the latest market statistics and performance metrics for our token.
              </p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            <Card className="overflow-hidden border-purple-100 dark:border-purple-900">
              <CardContent className="p-0">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between bg-purple-50 p-4 dark:bg-purple-950/30">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium">Market Cap</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-2xl font-bold">$24.5M</div>
                    <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                      <ArrowUp className="h-3 w-3" />
                      <span>12.5%</span>
                      <span className="text-muted-foreground">vs last week</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border-purple-100 dark:border-purple-900">
              <CardContent className="p-0">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between bg-purple-50 p-4 dark:bg-purple-950/30">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium">Token Price</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-2xl font-bold">$0.245</div>
                    <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                      <ArrowUp className="h-3 w-3" />
                      <span>8.3%</span>
                      <span className="text-muted-foreground">vs yesterday</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border-purple-100 dark:border-purple-900">
              <CardContent className="p-0">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between bg-purple-50 p-4 dark:bg-purple-950/30">
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium">Holders</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-2xl font-bold">18,245</div>
                    <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                      <ArrowUp className="h-3 w-3" />
                      <span>124</span>
                      <span className="text-muted-foreground">new today</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="overflow-hidden border-purple-100 dark:border-purple-900">
              <CardContent className="p-0">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between bg-purple-50 p-4 dark:bg-purple-950/30">
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      <span className="font-medium">24h Volume</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="text-2xl font-bold">$1.2M</div>
                    <div className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400">
                      <ArrowDown className="h-3 w-3" />
                      <span>3.2%</span>
                      <span className="text-muted-foreground">vs yesterday</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
