// Footer Component
// Generated: 2025-08-28T10:57:08.693Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Coffee,
  Clock,
  Truck
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Services",
      links: [
        { name: "Mobile Coffee", href: "#features" },
        { name: "Event Catering", href: "#features" },
        { name: "Corporate Services", href: "#features" },
        { name: "Private Parties", href: "#features" },
        { name: "Wedding Coffee", href: "#features" },
        { name: "Festival Catering", href: "#features" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About RoadBrew", href: "#about" },
        { name: "Our Story", href: "/story" },
        { name: "Coffee Blog", href: "/blog" },
        { name: "Careers", href: "/careers" },
        { name: "Press Kit", href: "/press" },
        { name: "Contact Us", href: "#contact" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Booking Guide", href: "/booking-guide" },
        { name: "Menu Options", href: "/menu" },
        { name: "Service Areas", href: "/areas" },
        { name: "FAQ", href: "/faq" },
        { name: "Reviews", href: "/reviews" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Food Safety", href: "/safety" },
        { name: "Licensing", href: "/licensing" },
        { name: "Insurance", href: "/insurance" },
        { name: "Cancellation Policy", href: "/cancellation" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/roadbrew" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/roadbrew" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/roadbrew" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/roadbrew" }
  ]

  return (
    <footer className="bg-secondary text-background border-t border-secondary/20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Coffee className="size-5 text-background" />
                </div>
                <span className="font-bold text-xl text-background">RoadBrew</span>
              </Link>
              <p className="text-background/80 text-sm leading-relaxed mb-6">
                Premium mobile coffee service bringing barista-quality drinks directly to your location. 
                Perfect for events, offices, and special occasions across the city.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">hello@roadbrew.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">+1 (555) BREW-NOW</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">Serving Greater Metro Area</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="size-4 text-primary flex-shrink-0" />
                <span className="text-background/80">Mon-Sun: 6AM - 8PM</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-background">Stay Caffeinated</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-background/20 rounded-md bg-background/10 text-background placeholder:text-background/60 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-background/60">
                Get updates on new menu items and special offers. No spam, just coffee love.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-background">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-background/70 hover:text-background transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/20 bg-secondary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-background/70">
              <span>© 2024 RoadBrew Mobile Coffee. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Brewing excellence <Coffee className="size-3 text-primary" /> on the road
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-background/70 mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-background/70 group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-background/10">
            <Link href="/service-areas" className="text-xs text-background/60 hover:text-background transition-colors">
              Service Areas
            </Link>
            <Link href="/food-safety" className="text-xs text-background/60 hover:text-background transition-colors">
              Food Safety
            </Link>
            <Link href="/booking-terms" className="text-xs text-background/60 hover:text-background transition-colors">
              Booking Terms
            </Link>
            <Link href="/support" className="text-xs text-background/60 hover:text-background transition-colors">
              24/7 Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}