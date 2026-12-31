
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload, ArrowLeft, Loader2, FileText } from "lucide-react";

export default function AdminProofsPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<any[]>([]);
  const [orderId, setOrderId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "admin") {
        router.replace("/dashboard");
        return;
      }

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .in("status", ["proof", "artwork", "order", "production"])
        .order("created_at", { ascending: false });

      if (error) setMessage(error.message);
      setOrders(data || []);
      setLoading(false);
    }

    init();
  }, [router]);

  async function uploadProof() {
    if (!file || !orderId) return;

    setUploading(true);
    setMessage("");

    try {
      const allowed = ["application/pdf", "image/png", "image/jpeg"];

      if (!allowed.includes(file.type)) {
        throw new Error("Upload only PDF, PNG or JPG files.");
      }

      if (file.size > 10 * 1024 * 1024) {
        throw new Error("File must be under 10 MB.");
      }

      const order = orders.find((o) => o.id === orderId);

      if (!order) throw new Error("Order not found.");

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = `${order.user_id}/${orderId}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("proofs")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { error: dbError } = await supabase
        .from("proofs")
        .insert({
          order_id: orderId,
          user_id: order.user_id,
          file_name: file.name,
          file_path: filePath,
          status: "pending",
        });

      if (dbError) throw dbError;

      const { error: orderError } = await supabase
        .from("orders")
        .update({ status: "proof" })
        .eq("id", orderId);

      if (orderError) throw orderError;

      setMessage("Proof uploaded successfully!");
      setFile(null);

    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return <div className="p-20 text-center text-[#171717]">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-[#f6f5f1] px-6 py-12 text-[#171717]">
      <div className="mx-auto max-w-3xl">

        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500">
          <ArrowLeft size={17} /> Admin dashboard
        </Link>

        <div className="mt-8 border border-black/10 bg-white p-8">

          <p className="text-xs font-bold tracking-widest text-[#e65b35]">
            PRODUCTION MANAGEMENT
          </p>

          <h1 className="mt-3 text-3xl font-black">Upload customer proof.</h1>

          <p className="mt-3 text-sm text-neutral-500">
            Upload a production proof for customer review and approval.
          </p>

          <label className="mt-8 block text-sm font-bold">Select order</label>

          <select
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="mt-3 w-full border border-black/15 bg-[#f9f9f7] p-4 text-sm text-[#171717]"
          >
            <option value="">Choose an order</option>
            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                {order.product_name} — {order.id.slice(0, 8)} — {order.status}
              </option>
            ))}
          </select>

          <label className="mt-7 block text-sm font-bold">Proof file</label>

          <div className="mt-3 border-2 border-dashed border-black/15 p-8 text-center">
            <FileText size={32} className="mx-auto text-[#e65b35]" />
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-5 block w-full text-sm text-neutral-600"
            />
            <p className="mt-3 text-xs text-neutral-500">
              PDF, PNG or JPG · Maximum 10 MB
            </p>
          </div>

          {message && (
            <p className="mt-5 border border-black/10 bg-[#f6f5f1] p-4 text-sm">
              {message}
            </p>
          )}

          <button
            disabled={!file || !orderId || uploading}
            onClick={uploadProof}
            className="mt-7 flex w-full items-center justify-center gap-3 bg-[#e65b35] p-4 font-bold text-white hover:bg-black disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Upload size={18} />
            )}
            {uploading ? "Uploading..." : "Upload proof for customer"}
          </button>

        </div>
      </div>
    </main>
  );
}
