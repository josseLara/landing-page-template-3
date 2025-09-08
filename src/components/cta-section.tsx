import { Button } from "./ui/button"
import { Mail, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
              Ready to build something <span className="text-primary">amazing?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Join thousands of developers who are already building faster with NS Tech. Start your free trial today.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full h-14 pl-12 pr-4 rounded-xl border border-border bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <Button size="lg" className="w-full h-14 text-base font-semibold gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
            <p className="text-sm text-muted-foreground mt-4">No credit card required. Start building in minutes.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
