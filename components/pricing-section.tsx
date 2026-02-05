import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const features = [
  "Unlimited workflows",
  "Advanced automation rules",
  "Real-time analytics dashboard",
  "Priority support",
  "Team collaboration tools",
  "API access",
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            One plan. Everything included. No hidden fees.
          </p>
        </div>
        <Card className="mx-auto max-w-md border-border bg-card">
          <CardHeader className="pb-4 text-center">
            <p className="mb-2 text-sm font-medium text-muted-foreground">Pro Plan</p>
            <CardTitle className="text-5xl font-bold text-foreground">
              $49
              <span className="text-lg font-normal text-muted-foreground">/month</span>
            </CardTitle>
            <p className="mt-2 text-sm text-muted-foreground">Billed monthly. Cancel anytime.</p>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="mb-8 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full rounded-full" size="lg">
              <Link href="/checkout">Start Your Free Trial</Link>
            </Button>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              14-day free trial. No credit card required.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
