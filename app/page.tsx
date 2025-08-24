import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Zap, CheckCircle, Star, ArrowRight, Play } from "lucide-react"
import { DemoCalendar } from "@/components/demo-calendar"
import { DashboardDemo } from "@/components/dashboard-demo"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 hidden md:flex">
            <div className="flex items-center space-x-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
                <Calendar className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="hidden font-bold sm:inline-block">SmartBook</span>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <nav className="flex items-center space-x-6 text-sm font-medium">
              <a href="#features" className="transition-colors hover:text-foreground/80 text-foreground/60">
                Features
              </a>
              <a href="#demo" className="transition-colors hover:text-foreground/80 text-foreground/60">
                Demo
              </a>
              <a href="#dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60">
                Dashboard
              </a>
              <a href="#pricing" className="transition-colors hover:text-foreground/80 text-foreground/60">
                Pricing
              </a>
            </nav>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" asChild>
                <a href="/auth">Sign In</a>
              </Button>
              <Button size="sm" asChild>
                <a href="/auth">Get Started</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="container space-y-6 py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2 text-center">
          <Badge variant="outline" className="mb-4">
            <Zap className="mr-1 h-3 w-3" />
            AI-Powered Scheduling
          </Badge>
          <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1]">
            Smart Booking Made <span className="text-primary">Simple</span>
          </h1>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            Streamline your appointments with intelligent scheduling, automated reminders, and seamless calendar
            integration. Perfect for businesses of all sizes.
          </p>
        </div>
        <div className="mx-auto flex max-w-[400px] flex-col gap-2 sm:max-w-none sm:flex-row sm:justify-center">
          <Button size="lg" className="h-11" asChild>
            <a href="/auth">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button variant="outline" size="lg" className="h-11 bg-transparent">
            <Play className="mr-2 h-4 w-4" />
            Watch Demo
          </Button>
        </div>
        <div className="mx-auto flex max-w-[400px] flex-col gap-2 text-center text-sm text-muted-foreground sm:max-w-none sm:flex-row sm:justify-center sm:gap-6">
          <div className="flex items-center justify-center gap-1">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span>14-day free trial</span>
          </div>
        </div>
      </section>

      <section id="demo" className="container py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            See SmartBook in action
          </h2>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            Try our interactive demo calendar and experience the simplicity of smart booking
          </p>
        </div>
        <div className="mx-auto mt-8 max-w-4xl">
          <DemoCalendar />
        </div>
      </section>

      <section id="dashboard" className="container py-8 md:py-12 lg:py-24 bg-gray-50/50">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            Manage Your Services
          </h2>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            Create and customize your bookable services with flexible pricing, duration, and categories
          </p>
        </div>
        <div className="mt-8">
          <DashboardDemo />
        </div>
      </section>

      <section id="features" className="container space-y-6 py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl">
            Everything you need to manage bookings
          </h2>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            Powerful features designed to save time and delight your customers
          </p>
        </div>
        <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
          {[
            {
              icon: Calendar,
              title: "Smart Scheduling",
              description: "AI-powered scheduling that prevents conflicts and optimizes your calendar automatically.",
            },
            {
              icon: Clock,
              title: "Automated Reminders",
              description: "Reduce no-shows with customizable email and SMS reminders sent automatically.",
            },
            {
              icon: Users,
              title: "Team Management",
              description: "Manage multiple staff calendars, set availability, and handle group bookings effortlessly.",
            },
            {
              icon: Zap,
              title: "Instant Booking",
              description: "Customers can book appointments 24/7 through your personalized booking page.",
            },
            {
              icon: CheckCircle,
              title: "Payment Integration",
              description: "Accept payments, deposits, and manage cancellation policies seamlessly.",
            },
            {
              icon: Star,
              title: "Customer Reviews",
              description: "Collect feedback and build trust with integrated review and rating system.",
            },
          ].map((feature, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg border bg-background p-2">
              <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                <feature.icon className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container space-y-6 py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            Trusted by thousands of businesses
          </h2>
        </div>
        <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
          {[
            {
              quote:
                "SmartBook transformed how we handle appointments. Our no-show rate dropped by 60% and customer satisfaction is through the roof.",
              author: "Sarah Chen",
              role: "Spa Owner",
              rating: 5,
            },
            {
              quote:
                "The AI scheduling is incredible. It automatically handles conflicts and optimizes our calendar better than we ever could manually.",
              author: "Marcus Rodriguez",
              role: "Dental Practice Manager",
              rating: 5,
            },
            {
              quote:
                "Setup was effortless and our clients love the booking experience. We've seen a 40% increase in online bookings since switching.",
              author: "Emily Watson",
              role: "Fitness Studio Owner",
              rating: 5,
            },
          ].map((testimonial, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg border bg-background p-2">
              <div className="flex h-[200px] flex-col justify-between rounded-md p-6">
                <div className="flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-sm leading-relaxed">"{testimonial.quote}"</blockquote>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container space-y-6 py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            Ready to streamline your bookings?
          </h2>
          <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
            Join thousands of businesses already using SmartBook to save time and delight customers.
          </p>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button size="lg" className="h-11" asChild>
              <a href="/auth">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="h-11 bg-transparent">
              Schedule a Demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">14-day free trial • No credit card required • Cancel anytime</p>
        </div>
      </section>

      <footer className="border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <div className="flex items-center space-x-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
                <Calendar className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold">SmartBook</span>
            </div>
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              The intelligent booking system that grows with your business.
            </p>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © 2025 SmartBook. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
