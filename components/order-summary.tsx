import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check } from "lucide-react"

const features = [
  "Unlimited workflows",
  "Advanced automation",
  "Real-time analytics",
  "Priority support",
]

export function OrderSummary() {
  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-xl text-foreground">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground">FlowStack Pro</h3>
            <p className="text-sm text-muted-foreground">Monthly subscription</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-foreground">$49.00</p>
            <p className="text-sm text-muted-foreground line-through">$79.00</p>
          </div>
        </div>

        <div className="rounded-lg bg-secondary p-3">
          <p className="text-sm font-medium text-foreground">14-day free trial included</p>
          <p className="text-sm text-muted-foreground">{"You won't be charged until the trial ends"}</p>
        </div>

        <ul className="space-y-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-foreground" />
              {feature}
            </li>
          ))}
        </ul>

        <Separator className="bg-border" />

        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground">Total due today</span>
          <span className="text-2xl font-bold text-foreground">$0.00</span>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          After your trial, you will be charged $49.00/month. Cancel anytime.
        </p>
      </CardContent>
    </Card>
  )
}
