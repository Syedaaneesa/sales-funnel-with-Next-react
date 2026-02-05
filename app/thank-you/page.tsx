import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Mail, Rocket, BookOpen } from "lucide-react"

export const metadata = {
  title: "Thank You - FlowStack",
  description: "Your FlowStack subscription is confirmed",
}

const nextSteps = [
  {
    icon: Mail,
    title: "Check your email",
    description: "We've sent you a confirmation email with your account details and login instructions.",
  },
  {
    icon: Rocket,
    title: "Set up your workspace",
    description: "Create your first workflow and invite team members to start collaborating.",
  },
  {
    icon: BookOpen,
    title: "Explore the guides",
    description: "Visit our documentation to learn best practices and maximize your productivity.",
  },
]

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-center px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">F</span>
            </div>
            <span className="text-xl font-semibold text-foreground">FlowStack</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary">
            <CheckCircle className="h-10 w-10 text-primary-foreground" />
          </div>

          <h1 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Welcome to FlowStack!
          </h1>

          <p className="mb-2 text-lg text-muted-foreground">
            {"Your subscription has been confirmed and you're all set."}
          </p>

          <p className="mb-12 text-muted-foreground">
            Your 14-day free trial has started. We can{"'"}t wait to see what you{"'"}ll build!
          </p>

          <div className="mb-12 space-y-4">
            {nextSteps.map((step) => (
              <Card key={step.title} className="border-border bg-card text-left">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                    <step.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/">Go to Dashboard</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-transparent">
              <Link href="/">Return to Homepage</Link>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Questions? Contact us at{" "}
            <a href="mailto:support@flowstack.com" className="text-foreground underline underline-offset-4 hover:no-underline">
              support@flowstack.com
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
