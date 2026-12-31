
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase/client";

const products = [
  { id: "01", name: "Labels & Stickers", base: 2.5, description: "Premium custom labels for product packaging and branding.", image: "https://images.unsplash.com/photo-1634942536790-2537b5c8c78e?w=1000" },
  { id: "02", name: "Race & Event Numbers", base: 12, description: "Professional race bibs for sporting events and competitions.", image: "https://images.unsplash.com/photo-1533561052604-c3beb6d55b8d?w=1000" },
  { id: "03", name: "MTB Boards", base: 45, description: "Custom mountain bike number plates.", image: "https://images.unsplash.com/photo-1544191696-15693072e0b5?w=1000" },
  { id: "04", name: "Custom Stamps", base: 150, description: "Personalised stamps for business and office use.", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000" },
  { id: "05", name: "Trophies", base: 350, description: "Custom trophies and awards for every achievement.", image: "https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?w=1000" },
  { id: "06", name: "Laser-cut Work", base: 200, description: "Precision laser-cut custom designs.", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000" },
];

const materials = [
  { name: "Standard", multiplier: 1 },
  { name: "Premium", multiplier: 1.5 },
  { name: "Waterproof", multiplier: 1.8 },
];

function ProductContent() {
  const params = useParams();
  const id = String(params.id);

  const product = products.find((p) => p.id === id) || products[0];

  const [quantity, setQuantity] = useState(100);
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);
  const [material, setMaterial] = useState("Standard");
  const [orientation, setOrientation] = useState("Landscape");

  const selectedMaterial = materials.find(m => m.name === material)!;

  const area = (width * height) / 10000;
  const subtotal = product.base * area * quantity * selectedMaterial.multiplier;

  const discount =
    quantity >= 1000 ? 0.25 :
      quantity >= 500 ? 0.15 :
        quantity >= 100 ? 0.10 : 0;

  const discountedPrice = subtotal * (1 - discount);
  const tax = discountedPrice * 0.18;
  const total = discountedPrice + tax;
  const unitPrice = total / quantity;

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#171717]">

      <nav className="border-b border-black/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-black">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>
          <Link href="/" className="text-sm font-semibold hover:text-[#e65b35]">
            Back to catalogue
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-8">

        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500">
          <ArrowLeft size={16} /> Back to products
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <div className="overflow-hidden bg-neutral-200">
              <img
                src={product.image}
                alt={product.name}
                className="h-[400px] w-full object-cover"
              />
            </div>

            <div className="mt-8">
              <p className="text-xs font-bold tracking-widest text-[#e65b35]">
                CUSTOM PRINT SOLUTIONS
              </p>
              <h1 className="mt-3 text-4xl font-black">{product.name}</h1>
              <p className="mt-4 leading-7 text-neutral-500">
                {product.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="border border-black/10 bg-white p-5">
                  <p className="text-xs text-neutral-500">Custom dimensions</p>
                  <p className="mt-2 font-bold">Flexible sizing</p>
                </div>
                <div className="border border-black/10 bg-white p-5">
                  <p className="text-xs text-neutral-500">Volume savings</p>
                  <p className="mt-2 font-bold">Up to 25%*</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-fit border border-black/10 bg-white p-7 lg:p-9">

            <p className="text-xs font-bold tracking-widest text-[#e65b35]">
              CONFIGURE YOUR PRODUCT
            </p>

            <h2 className="mt-3 text-2xl font-black">Product specifications</h2>

            <div className="mt-8">
              <label className="text-sm font-bold">Width (mm)</label>
              <input
                type="number"
                min="10"
                max="1000"
                value={width}
                onChange={(e) => setWidth(Math.max(10, Math.min(1000, Number(e.target.value) || 10)))}
                className="mt-3 w-full border border-black/15 bg-[#f6f5f1] px-4 py-3 outline-none focus:border-[#e65b35]"
              />
            </div>

            <div className="mt-5">
              <label className="text-sm font-bold">Height (mm)</label>
              <input
                type="number"
                min="10"
                max="1000"
                value={height}
                onChange={(e) => setHeight(Math.max(10, Math.min(1000, Number(e.target.value) || 10)))}
                className="mt-3 w-full border border-black/15 bg-[#f6f5f1] px-4 py-3 outline-none focus:border-[#e65b35]"
              />
            </div>

            <div className="mt-5">
              <label className="text-sm font-bold">Material</label>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {materials.map(m => (
                  <button
                    key={m.name}
                    onClick={() => setMaterial(m.name)}
                    className={`border p-3 text-xs font-bold transition ${material === m.name
                        ? "border-[#e65b35] bg-[#e65b35] text-white"
                        : "border-black/15 hover:border-black"
                      }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-bold">Orientation</label>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value)}
                className="mt-3 w-full border border-black/15 bg-[#f6f5f1] px-4 py-3"
              >
                <option>Landscape</option>
                <option>Portrait</option>
                <option>Square</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="text-sm font-bold">Quantity</label>
              <div className="mt-3 flex items-center justify-between border border-black/15 p-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 10))}
                  className="p-2 hover:bg-neutral-100"
                >
                  <Minus size={18} />
                </button>

                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-24 text-center font-bold outline-none"
                />

                <button
                  onClick={() => setQuantity(quantity + 10)}
                  className="p-2 hover:bg-neutral-100"
                >
                  <Plus size={18} />
                </button>
              </div>
              <p className="mt-2 text-xs text-neutral-500">
                10% off at 100 · 15% off at 500 · 25% off at 1,000
              </p>
            </div>

            <div className="mt-8 border border-black/10 bg-[#f6f5f1] p-6">

              <div className="flex items-center justify-between">
                <p className="font-black">Price summary</p>
                <span className="text-xs text-green-700">Live calculation</span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">Volume discount</span>
                  <span className="text-green-700">-₹{(subtotal * discount).toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">GST (18%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-black/10 pt-5">
                <div>
                  <p className="text-xs text-neutral-500">Total including GST</p>
                  <p className="mt-1 text-3xl font-black">₹{total.toFixed(2)}</p>
                </div>
                <p className="text-xs text-neutral-500">
                  ₹{unitPrice.toFixed(2)} / unit
                </p>
              </div>
            </div>


            <button
              onClick={async () => {
                const {
                  data: { user },
                  error: authError,
                } = await supabase.auth.getUser();

                if (authError || !user) {
                  sessionStorage.setItem(
                    "pendingOrder",
                    JSON.stringify({
                      productId: product.id,
                      productName: product.name,
                      quantity,
                      width,
                      height,
                      material,
                      orientation,
                      total: Number(total.toFixed(2)),
                    })
                  );

                  window.location.href = "/login";
                  return;
                }

                const { data, error } = await supabase
                  .from("orders")
                  .insert({
                    user_id: user.id,
                    product_name: product.name,
                    quantity,
                    width,
                    height,
                    material,
                    orientation,
                    total: Number(total.toFixed(2)),
                    status: "order",
                  })
                  .select()
                  .single();

                if (error) {
                  alert(error.message);
                  return;
                }

                window.location.href = "/dashboard";
              }}
              className="mt-6 flex w-full items-center justify-center gap-3 bg-[#e65b35] px-6 py-4 font-bold text-white transition hover:bg-black"
            >
              Continue to order <ArrowRight size={18} />
            </button>


            <p className="mt-4 text-center text-xs text-neutral-400">
              Final production specifications are subject to artwork approval.
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        Loading product...
      </div>
    }>
      <ProductContent />
    </Suspense>
  );
}