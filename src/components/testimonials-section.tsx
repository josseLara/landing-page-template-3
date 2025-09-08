import { Card, CardContent } from "./ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Built by makers, loved by <span className="text-primary">thousands</span> of developers
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Join the community of developers who trust NS Tech to build exceptional products faster and more
            efficiently.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {/* Featured Testimonial */}
          <Card className="md:col-span-2 lg:row-span-2 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="h-full flex flex-col justify-between p-0">
              <div className="space-y-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-xl font-medium leading-relaxed">
                  "NS Tech has completely transformed our development workflow. The component library is incredibly
                  well-designed, and the developer experience is outstanding. We've reduced our development time by 60%
                  while improving code quality."
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-6">
                <Avatar className="w-14 h-14">
                  <AvatarImage src="https://tailus.io/images/reviews/shekinah.webp" alt="Shekinah Tshiokufila" />
                  <AvatarFallback>ST</AvatarFallback>
                </Avatar>
                <div>
                  <cite className="font-semibold text-foreground">Shekinah Tshiokufila</cite>
                  <p className="text-sm text-muted-foreground">Senior Software Engineer at Nike</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regular Testimonials */}
          <Card className="p-6">
            <CardContent className="h-full flex flex-col justify-between p-0">
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="font-medium">
                  "Exceptional quality and attention to detail. NS Tech is a game-changer for modern web development."
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="https://tailus.io/images/reviews/jonathan.webp" alt="Jonathan Yombo" />
                  <AvatarFallback>JY</AvatarFallback>
                </Avatar>
                <div>
                  <cite className="text-sm font-medium">Jonathan Yombo</cite>
                  <p className="text-xs text-muted-foreground">Lead Developer</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-6">
            <CardContent className="h-full flex flex-col justify-between p-0">
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="font-medium">
                  "The best development toolkit I've used. Clean, professional, and incredibly powerful."
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="https://tailus.io/images/reviews/yucel.webp" alt="Yucel Faruksahan" />
                  <AvatarFallback>YF</AvatarFallback>
                </Avatar>
                <div>
                  <cite className="text-sm font-medium">Yucel Faruksahan</cite>
                  <p className="text-xs text-muted-foreground">Creator, Tailkits</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-6">
            <CardContent className="h-full flex flex-col justify-between p-0">
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="font-medium">
                  "Outstanding documentation and support. Makes complex development tasks feel effortless."
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="https://tailus.io/images/reviews/rodrigo.webp" alt="Rodrigo Aguilar" />
                  <AvatarFallback>RA</AvatarFallback>
                </Avatar>
                <div>
                  <cite className="text-sm font-medium">Rodrigo Aguilar</cite>
                  <p className="text-xs text-muted-foreground">Creator, TailwindAwesome</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
