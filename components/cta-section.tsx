import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
            Ready to transform your workflow?
          </h2>
          <p className="mb-8 text-pretty text-lg text-primary-foreground/80">
            Join thousands of teams who have already streamlined their operations with FlowStack.
          </p>
          <Button asChild size="lg" variant="secondary" className="gap-2 rounded-full px-8">
            <Link href="/checkout">
              Get Started Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
