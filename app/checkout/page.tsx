import Link from "next/link"
import { CheckoutForm } from "@/components/checkout-form"
import { OrderSummary } from "@/components/order-summary"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Checkout - FlowStack",
  description: "Complete your FlowStack Pro subscription",
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <div className="mx-auto flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">F</span>
            </div>
            <span className="text-xl font-semibold text-foreground">FlowStack</span>
          </div>
          <div className="w-[100px]" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="mb-2 text-3xl font-bold text-foreground">Complete Your Order</h1>
            <p className="text-muted-foreground">Start your 14-day free trial today</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <CheckoutForm />
            </div>
            <div className="order-1 lg:order-2">
              <OrderSummary />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
