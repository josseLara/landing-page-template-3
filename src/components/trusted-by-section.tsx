import { InfiniteSlider } from "./ui/infinite-slider"
import { ProgressiveBlur } from "./ui/progressive-blur"

export function TrustedBySection() {
  return (
    <section className="py-16 border-y border-border/50 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:min-w-44 text-center md:text-left">
            <p className="text-sm font-medium text-muted-foreground">Trusted by industry leaders</p>
          </div>

          <div className="relative flex-1 py-6">
            <InfiniteSlider speedOnHover={20} speed={40} gap={112}>
              <div className="flex items-center justify-center">
                <img
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/nvidia.svg"
                  alt="Nvidia"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  className="h-6 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/github.svg"
                  alt="GitHub"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/nike.svg"
                  alt="Nike"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/openai.svg"
                  alt="OpenAI"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  className="h-6 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/laravel.svg"
                  alt="Laravel"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity dark:invert"
                  src="https://html.tailus.io/blocks/customers/lemonsqueezy.svg"
                  alt="Lemon Squeezy"
                />
              </div>
            </InfiniteSlider>

            <ProgressiveBlur
              className="pointer-events-none absolute left-0 top-0 h-full w-20"
              direction="left"
              blurIntensity={1}
            />
            <ProgressiveBlur
              className="pointer-events-none absolute right-0 top-0 h-full w-20"
              direction="right"
              blurIntensity={1}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
