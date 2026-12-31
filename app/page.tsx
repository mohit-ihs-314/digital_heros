
import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";

import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Zap,
  ShieldCheck,
} from "lucide-react";

const divisions = [
  {
    no: "01",
    name: "Labels & Stickers",
    desc: "Precision printed labels for products and packaging.",
    image:
      "https://images.unsplash.com/photo-1634942536790-2537b5c8c78e?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    tag: "BRANDING",
  },
  {
    no: "02",
    name: "Race & Event Numbers",
    desc: "Professional race bibs built for every competition.",
    image:
      "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=900&q=85",
    tag: "SPORTS",
  },
  {
    no: "03",
    name: "MTB Boards",
    desc: "Durable custom number plates for mountain biking.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?auto=format&fit=crop&w=900&q=85",
    tag: "CYCLING",
  },
  {
    no: "04",
    name: "Custom Stamps",
    desc: "Reliable custom stamps for business and everyday use.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    tag: "BUSINESS",
  },
  {
    no: "05",
    name: "Trophies",
    desc: "Celebrate achievement with personalised awards.",
    image:
      "https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?auto=format&fit=crop&w=900&q=85",
    tag: "AWARDS",
  },
  {
    no: "06",
    name: "Laser-cut Work",
    desc: "Precision-cut designs in a variety of materials.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
    fallback:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
    tag: "CUSTOM",
  },
];

const heroImage =
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=90";

const heroFallback =
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#171717]">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-black/10 bg-[#f6f5f1]/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12">

          <Link href="/" className="text-2xl font-black tracking-tight">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-medium md:flex">
            <Link
              href="#products"
              className="transition hover:text-[#e65b35]"
            >
              Products
            </Link>

            <Link
              href="#about"
              className="transition hover:text-[#e65b35]"
            >
              About us
            </Link>

            <Link
              href="#process"
              className="transition hover:text-[#e65b35]"
            >
              How it works
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden text-sm font-semibold hover:text-[#e65b35] sm:block"
            >
              Sign in
            </Link>

            <Link
              href="#products"
              className="flex items-center gap-2 bg-[#e65b35] px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
            >
              Start a project
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-black/10">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28">

          {/* Hero Content */}
          <div className="relative z-10">

            <div className="mb-8 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#e65b35]">
              <span className="h-2 w-2 rounded-full bg-[#e65b35]" />
              YOUR IDEAS. OUR PRECISION.
            </div>

            <h1 className="max-w-3xl text-6xl font-black leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
              PRINTING
              <br />
              BEYOND
              <br />
              <span className="text-[#e65b35]">LIMITS.</span>
            </h1>

            <p className="mt-8 max-w-md text-base leading-7 text-neutral-600">
              From product labels to precision laser cutting.
              Configure, customise and order professional print
              products — all in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="#products"
                className="flex items-center gap-3 bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-[#e65b35]"
              >
                Explore products
                <ArrowRight size={17} />
              </Link>

              <Link
                href="#process"
                className="border border-black/20 px-7 py-4 text-sm font-bold transition hover:border-black"
              >
                How it works
              </Link>

            </div>

            {/* Statistics */}
            <div className="mt-16 grid max-w-md grid-cols-3 border-t border-black/10 pt-7">

              <div>
                <p className="text-2xl font-black">06</p>
                <p className="mt-1 text-[10px] tracking-widest text-neutral-500">
                  DIVISIONS
                </p>
              </div>

              <div>
                <p className="text-2xl font-black">24/7</p>
                <p className="mt-1 text-[10px] tracking-widest text-neutral-500">
                  ORDERING
                </p>
              </div>

              <div>
                <p className="text-2xl font-black">100%</p>
                <p className="mt-1 text-[10px] tracking-widest text-neutral-500">
                  CUSTOM
                </p>
              </div>

            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-[480px] overflow-hidden bg-neutral-300 lg:h-[620px]">

            <FallbackImage
              src={heroImage}
              fallback={heroFallback}
              alt="Professional manufacturing and production workspace"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            <div className="absolute bottom-6 left-6 right-6 bg-white p-6">

              <p className="text-xs font-bold tracking-widest text-[#e65b35]">
                MADE TO MAKE AN IMPACT
              </p>

              <p className="mt-2 text-xl font-black">
                Your vision. Production ready.
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12"
      >

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#e65b35]">
              WHAT WE CREATE
            </p>

            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              SIX DIVISIONS.
              <br />
              INFINITE POSSIBILITIES.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-neutral-500">
            Explore our specialised print divisions and find
            the perfect solution for your next project.
          </p>

        </div>

        {/* Product Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {divisions.map((item) => (
            <Link
              href={`/products/${item.no}`}
              key={item.no}
              className="group overflow-hidden border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-neutral-200">

                <FallbackImage
                  src={item.image}
                  fallback={item.fallback}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-white px-3 py-2 text-[10px] font-bold tracking-widest">
                  {item.tag}
                </span>

                <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center bg-[#e65b35] text-white">
                  <ArrowUpRight size={20} />
                </span>

              </div>

              {/* Product Details */}
              <div className="p-6">

                <p className="mb-3 text-xs font-bold text-neutral-400">
                  / {item.no}
                </p>

                <h3 className="text-xl font-black">
                  {item.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-neutral-500">
                  {item.desc}
                </p>

              </div>

            </Link>
          ))}

        </div>
      </section>

      {/* About / Features */}
      <section
        id="about"
        className="bg-[#171717] px-6 py-20 text-white lg:px-12"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-3">

          <div>
            <Zap className="mb-5 text-[#e65b35]" size={30} />

            <h3 className="text-xl font-black">
              Instant pricing
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Configure your products and see pricing update instantly.
            </p>
          </div>

          <div>
            <Sparkles className="mb-5 text-[#e65b35]" size={30} />

            <h3 className="text-xl font-black">
              Custom designs
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Create your artwork with our online design experience.
            </p>
          </div>

          <div>
            <ShieldCheck className="mb-5 text-[#e65b35]" size={30} />

            <h3 className="text-xl font-black">
              Production ready
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Track your jobs from artwork approval to completion.
            </p>
          </div>

        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-6 py-20 text-center">

        <p className="text-xs font-bold tracking-widest text-[#e65b35]">
          SIMPLE BY DESIGN
        </p>

        <h2 className="mt-4 text-4xl font-black">
          FROM IDEA TO DELIVERY.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-500">
          Choose your product, customise your artwork, approve your
          proof and let our production workflow take care of the rest.
        </p>

      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 px-6 py-9 lg:px-12">

        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-5 text-xs text-neutral-500">

          <Link href="/" className="font-black tracking-tight text-black">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <p>
            © 2026 Digital Heroes. All rights reserved.
          </p>

          <p>
            Printing beyond limits.
          </p>

        </div>
      </footer>

    </main>
  );
}
