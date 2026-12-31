
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { generateOrderPDF } from "@/lib/generate-order-pdf";
import { supabase } from "@/lib/supabase/client";
import {
  LogOut,
  Package,
  Plus,
  User,
  ArrowUpRight,
  ShoppingBag,
  Clock,
  CheckCircle2,
} from "lucide-react";

type Order = {
  id: string;
  product_name: string;
  quantity: number;
  width: number;
  height: number;
  material: string;
  orientation: string;
  total: number;
  status: string;
  created_at: string;
};

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Order loading error:", error.message);
      }

      setOrders((data || []) as Order[]);
      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f5f1] text-[#171717]">
        <div className="text-center">
          <Package size={35} className="mx-auto mb-4 text-[#e65b35]" />
          <p className="font-bold">Loading dashboard...</p>
        </div>
      </main>
    );
  }

  const customerName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Customer";

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#171717]">

      {/* Navigation */}
      <nav className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">

          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-[#171717]"
          >
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <div className="flex items-center gap-5">
            <span className="hidden text-sm text-neutral-500 sm:block">
              {user?.email}
            </span>

            <button
              onClick={logout}
              className="flex items-center gap-2 text-sm font-bold text-[#171717] transition hover:text-[#e65b35]"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>

        </div>
      </nav>

      {/* Main content */}
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12">

        {/* Welcome */}
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#e65b35]">
            CUSTOMER PORTAL
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#171717] sm:text-5xl">
            Hello, {customerName}.
          </h1>

          <p className="mt-4 text-base text-neutral-600">
            Manage your orders, artwork and proofs.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Account */}
          <div className="border border-black/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
              <User size={22} />
            </div>

            <p className="mt-6 text-sm text-neutral-500">
              Account
            </p>

            <p className="mt-2 text-xl font-black text-[#171717]">
              Active customer
            </p>
          </div>

          {/* Orders */}
          <div className="border border-black/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
              <Package size={22} />
            </div>

            <p className="mt-6 text-sm text-neutral-500">
              Total orders
            </p>

            <p className="mt-2 text-3xl font-black text-[#171717]">
              {orders.length}
            </p>
          </div>

          {/* New order */}
          <div className="border border-black/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
              <Plus size={22} />
            </div>

            <p className="mt-6 text-sm text-neutral-500">
              Start a new order
            </p>

            <Link
              href="/"
              className="mt-2 inline-flex items-center gap-2 font-bold text-[#e65b35] hover:text-black"
            >
              Browse products
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* Order history */}
        <section className="mt-12 border border-black/10 bg-white p-6 sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-xs font-bold tracking-widest text-[#e65b35]">
                YOUR ACTIVITY
              </p>

              <h2 className="mt-2 text-2xl font-black text-[#171717]">
                Order history
              </h2>
            </div>

            <span className="bg-[#f6f5f1] px-4 py-2 text-xs font-bold text-neutral-600">
              {orders.length} ORDERS
            </span>

          </div>

          {orders.length === 0 ? (

            <div className="py-16 text-center">
              <ShoppingBag
                size={42}
                className="mx-auto text-neutral-300"
              />

              <h3 className="mt-5 text-lg font-bold text-[#171717]">
                No orders yet
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                Your orders will appear here once you place them.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 bg-[#e65b35] px-6 py-3 text-sm font-bold text-white hover:bg-black"
              >
                Explore products
                <ArrowUpRight size={17} />
              </Link>
            </div>

          ) : (

            <div className="mt-8 overflow-x-auto">

              <table className="w-full min-w-[650px] text-left">

                <thead>
                  <tr className="border-b border-black/10 bg-[#f8f7f4] text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Quantity</th>
                    <th className="px-5 py-4">Total</th>
                    <th className="px-5 py-4">Order date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Artwork</th>
                    <th className="px-5 py-4">Invoice</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (

                    <tr
                      key={order.id}
                      className="border-b border-black/5 transition hover:bg-[#faf9f6]"
                    >

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
                            <Package size={19} />
                          </div>

                          <span className="font-bold text-[#171717]">
                            {order.product_name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-5 text-sm text-neutral-700">
                        {order.quantity}
                      </td>

                      <td className="px-5 py-5 text-sm font-bold text-[#171717]">
                        ₹{Number(order.total).toFixed(2)}
                      </td>

                      <td className="px-5 py-5 text-sm text-neutral-500">
                        {new Date(order.created_at).toLocaleDateString("en-IN")}
                      </td>

                      <td className="px-5 py-5">
                        <span className="inline-flex items-center gap-2 bg-green-50 px-3 py-2 text-xs font-bold capitalize text-green-700">
                          <CheckCircle2 size={14} />
                          {order.status}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <Link
                          href={`/artwork/${order.id}`}
                          className="bg-[#e65b35] px-4 py-2 text-xs font-bold text-white hover:bg-black"
                        >
                          Upload artwork
                        </Link>
                      </td>

                      <td className="px-5 py-5">
                        <button
                          onClick={() => generateOrderPDF(order)}
                          className="rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-black"
                        >
                          Download PDF
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

          )}

        </section>

      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-black/10 bg-white px-6 py-7 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-4 text-xs text-neutral-500">
          <p className="font-black text-[#171717]">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </p>

          <p>© 2026 Digital Heroes. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}
