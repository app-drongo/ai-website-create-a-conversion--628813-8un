// Features Component
// Generated: 2025-08-28T10:57:08.693Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Coffee, 
  Clock, 
  Users, 
  MapPin, 
  Calendar, 
  Award,
  Truck,
  Headphones,
  Star
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Coffee,
      title: "Premium Coffee Experience",
      description: "Freshly roasted beans and professional espresso equipment for café-quality drinks every time.",
      badge: "Quality"
    },
    {
      icon: Clock,
      title: "Fast Response Time",
      description: "Quick setup and service with average 30-minute response for urgent coffee needs.",
      badge: "Speed"
    },
    {
      icon: Users,
      title: "Office Catering",
      description: "Perfect for team meetings, client visits, and daily office coffee service.",
      badge: "Workplace"
    },
    {
      icon: MapPin,
      title: "Mobile Service Area",
      description: "We bring the coffee shop to you - serving offices and events across the city.",
      badge: "Convenience"
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Same-day bookings, recurring office visits, and special event planning available.",
      badge: "Booking"
    },
    {
      icon: Award,
      title: "Professional Baristas",
      description: "Trained coffee professionals who create the perfect cup and great customer experience.",
      badge: "Expertise"
    },
    {
      icon: Truck,
      title: "Fully Equipped Truck",
      description: "State-of-the-art mobile coffee setup with everything needed for premium service.",
      badge: "Equipment"
    },
    {
      icon: Headphones,
      title: "Event Support",
      description: "Dedicated support for corporate events, conferences, and special occasions.",
      badge: "Events"
    },
    {
      icon: Star,
      title: "Customer Satisfaction",
      description: "4.9-star rating from hundreds of satisfied customers and repeat clients.",
      badge: "Reviews"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Why Choose RoadBrew
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Premium Coffee Service
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Delivered to You
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From busy office mornings to special events, RoadBrew brings professional coffee service 
            directly to your location with unmatched quality and convenience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to elevate your office coffee experience?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Schedule Coffee Service
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}