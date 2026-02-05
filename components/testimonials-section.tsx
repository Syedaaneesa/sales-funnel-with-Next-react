import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    quote: "FlowStack transformed how our team operates. We've cut processing time by 60% and eliminated countless manual errors.",
    name: "Sarah Chen",
    role: "Operations Director",
    company: "TechVentures Inc.",
    initials: "SC",
  },
  {
    quote: "The automation capabilities are incredible. What used to take us days now happens in minutes. Highly recommended!",
    name: "Michael Torres",
    role: "Head of Engineering",
    company: "ScaleUp Labs",
    initials: "MT",
  },
  {
    quote: "Finally, a platform that understands what modern teams need. The ROI was evident within the first month.",
    name: "Emily Watson",
    role: "CEO",
    company: "GrowthMetrics",
    initials: "EW",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary/50 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Trusted by industry leaders
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            See what our customers have to say about their experience.
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border bg-card">
              <CardContent className="p-6">
                <blockquote className="mb-6 text-foreground leading-relaxed">
                  {`"${testimonial.quote}"`}
                </blockquote>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 bg-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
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
