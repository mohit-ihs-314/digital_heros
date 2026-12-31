
"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { Upload, FileText, ArrowLeft, Loader2 } from "lucide-react";

function ArtworkUploadContent() {
  const params = useParams();
  const router = useRouter();
  const orderId = String(params.orderId);

  const [user, setUser] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadOrder() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", orderId)
        .eq("user_id", user.id)
        .single();

      if (error || !data) {
        setMessage("Order not found or access denied.");
      } else {
        setOrder(data);
      }

      setLoading(false);
    }

    loadOrder();
  }, [orderId, router]);

  async function uploadArtwork() {
    if (!file || !user || !order) return;

    setUploading(true);
    setMessage("");

    try {
      const allowedTypes = [
        "image/png",
        "image/jpeg",
        "application/pdf",
      ];

      if (!allowedTypes.includes(file.type)) {
        throw new Error("Only PNG, JPG and PDF files are allowed.");
      }

      if (file.size > 10 * 1024 * 1024) {
        throw new Error("File must be smaller than 10 MB.");
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = `${user.id}/${orderId}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("artwork")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { error: dbError } = await supabase
        .from("artworks")
        .insert({
          order_id: orderId,
          user_id: user.id,
          file_name: file.name,
          file_path: filePath,
          status: "uploaded",
        });

      if (dbError) throw dbError;

      const { error: orderError } = await supabase
        .from("orders")
        .update({ status: "artwork" })
        .eq("id", orderId)
        .eq("user_id", user.id);

      if (orderError) throw orderError;

      setMessage("Artwork uploaded successfully!");
      setFile(null);

      setTimeout(() => router.push("/dashboard"), 1200);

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

      <div className="mx-auto max-w-2xl">

        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500">
          <ArrowLeft size={16} /> Dashboard
        </Link>

        <div className="mt-8 border border-black/10 bg-white p-8">

          <p className="text-xs font-bold tracking-widest text-[#e65b35]">
            ARTWORK SUBMISSION
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Upload your artwork.
          </h1>

          {order && (
            <div className="mt-6 bg-[#f6f5f1] p-5">
              <p className="text-xs text-neutral-500">ORDER</p>
              <p className="mt-2 font-bold">{order.product_name}</p>
              <p className="mt-1 text-sm text-neutral-500">
                Quantity: {order.quantity}
              </p>
            </div>
          )}

          <div className="mt-8 border-2 border-dashed border-black/15 p-10 text-center">

            <Upload size={35} className="mx-auto text-[#e65b35]" />

            <p className="mt-5 font-bold">
              Select your artwork file
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              PNG, JPG or PDF · Maximum 10 MB
            </p>

            <input
              type="file"
              accept=".png,.jpg,.jpeg,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-6 block w-full text-sm text-neutral-600"
            />

            {file && (
              <div className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-[#171717]">
                <FileText size={18} />
                {file.name}
              </div>
            )}

          </div>

          {message && (
            <p className="mt-5 border border-black/10 bg-[#f6f5f1] p-4 text-sm text-[#171717]">
              {message}
            </p>
          )}

          <button
            disabled={!file || uploading || !order}
            onClick={uploadArtwork}
            className="mt-7 flex w-full items-center justify-center gap-3 bg-[#e65b35] p-4 font-bold text-white hover:bg-black disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                Submit artwork <Upload size={18} />
              </>
            )}
          </button>

        </div>
      </div>
    </main>
  );
}

export default function ArtworkUploadPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f6f5f1] text-[#171717]">
          <p className="font-bold">Loading artwork page...</p>
        </main>
      }
    >
      <ArtworkUploadContent />
    </Suspense>
  );
}