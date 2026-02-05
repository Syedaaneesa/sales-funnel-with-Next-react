import { Zap, Shield, BarChart3, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: Zap,
    title: "Automated Execution",
    description: "Streamline repetitive tasks with automated workflows that run 24/7 without manual intervention.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance certifications keep your data safe and secure at all times.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Monitor performance metrics and gain actionable insights with comprehensive dashboards.",
  },
  {
    icon: Clock,
    title: "Time Savings",
    description: "Reduce manual work by up to 80% and free your team to focus on high-value activities.",
  },
]

export function BenefitsSection() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need to scale
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Powerful features designed to help your team work smarter, not harder.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="border-border bg-card transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                  <benefit.icon className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{benefit.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
