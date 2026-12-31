
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import Papa from "papaparse";

import {
  LayoutDashboard,
  Package,
  Users,
  IndianRupee,
  LogOut,
  Search,
  RefreshCw,
  Download,
  FileImage,
  FileCheck,
} from "lucide-react";

type Order = {
  id: string;
  user_id: string;
  product_name: string;
  quantity: number;
  total: number;
  material: string;
  width: number;
  height: number;
  orientation?: string;
  status: string;
  created_at: string;
};

const statuses = [
  "quote",
  "order",
  "artwork",
  "proof",
  "production",
  "completed",
];

export default function AdminDashboard() {
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Export orders to CSV
  const exportOrdersCSV = () => {
    if (orders.length === 0) {
      alert("No orders available to export.");
      return;
    }

    const csv = Papa.unparse(
      orders.map((order) => ({
        "Order ID": order.id,
        "Customer ID": order.user_id,
        Product: order.product_name,
        Quantity: order.quantity,
        "Width (mm)": order.width,
        "Height (mm)": order.height,
        Material: order.material,
        Orientation: order.orientation || "-",
        "Total (INR)": order.total,
        Status: order.status,
        "Created At": new Date(order.created_at).toLocaleString("en-IN"),
      }))
    );

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `digital-heroes-orders-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // Load orders and verify admin
  async function loadOrders() {
    setLoading(true);
    setError("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      router.replace("/login");
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileError || profile?.role !== "admin") {
      router.replace("/dashboard");
      return;
    }

    const { data, error: ordersError } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (ordersError) {
      setError(ordersError.message);
    } else {
      setOrders((data || []) as Order[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  // Update order status
  async function updateStatus(id: string, status: string) {
    setUpdating(id);
    setError("");

    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      setOrders((previous) =>
        previous.map((order) =>
          order.id === id ? { ...order, status } : order
        )
      );
    }

    setUpdating(null);
  }

  // Logout
  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  // Search
  const filteredOrders = orders.filter((order) =>
    `${order.product_name} ${order.id} ${order.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Dashboard stats
  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const completed = orders.filter(
    (order) => order.status === "completed"
  ).length;

  const inProgress = orders.filter(
    (order) => order.status !== "completed"
  ).length;

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f5f1] text-[#171717]">
        <RefreshCw className="animate-spin text-[#e65b35]" />
        <span className="ml-3 font-bold">
          Loading admin panel...
        </span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#171717]">
      {/* Header */}
      <nav className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <div className="flex items-center gap-5">
            <span className="hidden bg-[#fff0eb] px-3 py-2 text-xs font-bold text-[#e65b35] sm:block">
              ADMIN PANEL
            </span>

            <button
              onClick={logout}
              className="flex items-center gap-2 text-sm font-bold hover:text-[#e65b35]"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1500px] px-6 py-10">
        {/* Heading */}
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#e65b35]">
            MANAGEMENT CONSOLE
          </p>

          <h1 className="mt-3 text-4xl font-black">
            Admin Dashboard.
          </h1>

          <p className="mt-3 text-sm text-neutral-500">
            Manage customer orders and monitor production progress.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-black/10 bg-white p-6">
            <LayoutDashboard className="text-[#e65b35]" size={25} />
            <p className="mt-5 text-sm text-neutral-500">
              Total orders
            </p>
            <h2 className="mt-1 text-3xl font-black">
              {orders.length}
            </h2>
          </div>

          <div className="border border-black/10 bg-white p-6">
            <IndianRupee className="text-[#e65b35]" size={25} />
            <p className="mt-5 text-sm text-neutral-500">
              Order value
            </p>
            <h2 className="mt-1 text-3xl font-black">
              ₹
              {revenue.toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </h2>
          </div>

          <div className="border border-black/10 bg-white p-6">
            <Package className="text-[#e65b35]" size={25} />
            <p className="mt-5 text-sm text-neutral-500">
              In progress
            </p>
            <h2 className="mt-1 text-3xl font-black">
              {inProgress}
            </h2>
          </div>

          <div className="border border-black/10 bg-white p-6">
            <Users className="text-[#e65b35]" size={25} />
            <p className="mt-5 text-sm text-neutral-500">
              Completed orders
            </p>
            <h2 className="mt-1 text-3xl font-black">
              {completed}
            </h2>
          </div>
        </div>

        {/* Orders */}
        <section className="mt-10 border border-black/10 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="text-2xl font-black">
                Order management
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                Review orders and update production stages.
              </p>
            </div>

            {/* Admin Actions */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/artwork"
                className="flex items-center gap-2 border border-black/15 bg-white px-4 py-3 text-sm font-bold text-[#171717] transition hover:border-[#e65b35] hover:text-[#e65b35]"
              >
                <FileImage size={17} />
                Review Artwork
              </Link>

              <Link
                href="/admin/proofs"
                className="flex items-center gap-2 bg-[#e65b35] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#cf4825]"
              >
                <FileCheck size={17} />
                Upload Proof
              </Link>

              <button
                onClick={exportOrdersCSV}
                disabled={orders.length === 0}
                className="flex items-center gap-2 border border-black/15 bg-white px-4 py-3 text-sm font-bold text-[#171717] hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={16} />
                Export CSV
              </button>

              <button
                onClick={loadOrders}
                className="flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold hover:bg-neutral-100"
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="mt-7 flex items-center gap-3 border border-black/15 bg-[#f9f9f7] px-4">
            <Search size={18} className="text-neutral-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product, order ID or status..."
              className="w-full bg-transparent py-4 text-sm text-[#171717] outline-none placeholder:text-neutral-400"
            />
          </div>

          {/* Table */}
          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="border-b bg-[#f8f7f4] text-xs uppercase tracking-wider text-neutral-500">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Product</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Specifications</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Production status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-black/5 hover:bg-[#faf9f6]"
                  >
                    <td className="p-4 text-xs font-bold text-neutral-500">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </td>

                    <td className="p-4 font-bold">
                      {order.product_name}
                    </td>

                    <td className="p-4 text-sm">
                      {order.quantity}
                    </td>

                    <td className="p-4 text-xs text-neutral-500">
                      {order.width || "-"} × {order.height || "-"} mm
                      <br />
                      {order.material || "Standard"}
                      {order.orientation && (
                        <>
                          <br />
                          {order.orientation}
                        </>
                      )}
                    </td>

                    <td className="p-4 text-sm font-bold">
                      ₹{Number(order.total).toFixed(2)}
                    </td>

                    <td className="p-4 text-xs text-neutral-500">
                      {new Date(order.created_at).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>

                    <td className="p-4">
                      <select
                        value={order.status}
                        disabled={updating === order.id}
                        onChange={(e) =>
                          updateStatus(order.id, e.target.value)
                        }
                        className="border border-black/15 bg-white px-3 py-2 text-xs font-bold text-[#171717] outline-none focus:border-[#e65b35] disabled:opacity-50"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() +
                              status.slice(1)}
                          </option>
                        ))}
                      </select>

                      {updating === order.id && (
                        <span className="ml-2 text-xs text-neutral-400">
                          Saving...
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="py-16 text-center">
                <Package
                  size={35}
                  className="mx-auto text-neutral-300"
                />

                <p className="mt-4 font-bold text-[#171717]">
                  No orders found
                </p>

                <p className="mt-2 text-sm text-neutral-500">
                  Try another search or refresh the order list.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <footer className="mt-10 border-t border-black/10 bg-white px-6 py-7">
        <p className="text-center text-xs text-neutral-500">
          DIGITAL HEROES — ADMIN MANAGEMENT SYSTEM
        </p>
      </footer>
    </main>
  );
}
