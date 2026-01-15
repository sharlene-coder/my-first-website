import { Button } from "@/components/ui/button";
import { ShoppingBag, Shirt, Monitor } from "lucide-react";
import { SliderDemo } from "@/components/slider-demo";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-4 py-24 text-center dark:bg-zinc-900">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
          Premium Merchandise <br className="hidden sm:inline" />
          for Developers
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          Level up your wardrobe with our high-quality collection of developer-focused apparel and accessories. Designed for comfort, styled for code.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" className="h-12 px-8 text-base">
            Shop Now
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 text-base">
            View Collections
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24 dark:bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Featured Collections
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
              Explore our most popular categories, curated just for you.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Shirt className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">
                Apparel
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Soft, durable t-shirts and hoodies featuring clean designs and witty code snippets.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">
                Accessories
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                From caps to tote bags, find the perfect accessories to complement your daily setup.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                <Monitor className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">
                Desk Gear
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Upgrade your battle station with mouse pads, mugs, and stickers that stand out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slider Section */}
      <section className="bg-zinc-50 py-24 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Adjust Your Fit
          </h2>
          <p className="mb-12 max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-300">
            Visualize the perfect fit for your style.
          </p>
          <div className="flex justify-center">
            <SliderDemo />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50 py-12 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} My Merch Store. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:text-zinc-500 dark:hover:text-zinc-400">
              Terms
            </a>
            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:text-zinc-500 dark:hover:text-zinc-400">
              Privacy
            </a>
            <a href="#" className="text-zinc-400 hover:text-zinc-500 dark:text-zinc-500 dark:hover:text-zinc-400">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
