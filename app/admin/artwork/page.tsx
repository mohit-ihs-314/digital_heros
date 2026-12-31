
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import {
  ArrowLeft,
  FileText,
  CheckCircle2,
  XCircle,
  Download,
  RefreshCw,
  Eye,
} from "lucide-react";

type Artwork = {
  id: string;
  order_id: string;
  user_id: string;
  file_name: string;
  file_path: string;
  status: string;
  admin_note: string | null;
  created_at: string;
  order?: {
    product_name: string;
    quantity: number;
    total: number;
  };
};

export default function ArtworkReviewPage() {
  const router = useRouter();

  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  async function loadArtworks() {
    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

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
      .from("artworks")
      .select(`
        *,
        order:orders (
          product_name,
          quantity,
          total
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setArtworks((data || []) as Artwork[]);
    setLoading(false);
  }

  useEffect(() => {
    loadArtworks();
  }, []);

  async function getFileUrl(path: string) {
    const { data, error } = await supabase.storage
      .from("artwork")
      .createSignedUrl(path, 300);

    if (error) {
      setError(error.message);
      return null;
    }

    return data.signedUrl;
  }

  async function openPreview(artwork: Artwork) {
    const url = await getFileUrl(artwork.file_path);

    if (url) {
      setPreview(url);
    }
  }

  async function downloadArtwork(artwork: Artwork) {
    const url = await getFileUrl(artwork.file_path);

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  async function reviewArtwork(
    artwork: Artwork,
    status: "approved" | "revision_requested"
  ) {
    setUpdating(artwork.id);
    setError("");

    const note = notes[artwork.id] || "";

    const { error: artworkError } = await supabase
      .from("artworks")
      .update({
        status,
        admin_note: note,
      })
      .eq("id", artwork.id);

    if (artworkError) {
      setError(artworkError.message);
      setUpdating(null);
      return;
    }

    const { error: orderError } = await supabase
      .from("orders")
      .update({
        status: status === "approved" ? "proof" : "artwork",
      })
      .eq("id", artwork.order_id);

    if (orderError) {
      setError(orderError.message);
      setUpdating(null);
      return;
    }

    setArtworks((previous) =>
      previous.map((item) =>
        item.id === artwork.id
          ? { ...item, status, admin_note: note }
          : item
      )
    );

    setUpdating(null);
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f5f1] text-[#171717]">
        <RefreshCw className="animate-spin text-[#e65b35]" />
        <span className="ml-3 font-bold">Loading artwork...</span>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f5f1] text-[#171717]">

      <nav className="border-b border-black/10 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-black">
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <Link
            href="/admin"
            className="flex items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft size={17} /> Admin dashboard
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12">

        <p className="text-xs font-bold tracking-widest text-[#e65b35]">
          PRODUCTION MANAGEMENT
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Artwork review.
        </h1>

        <p className="mt-3 text-neutral-500">
          Review customer artwork and approve files for production.
        </p>

        {error && (
          <div className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-black">
            Submitted artwork ({artworks.length})
          </h2>

          <button
            onClick={loadArtworks}
            className="flex items-center gap-2 border border-black/15 bg-white px-4 py-3 text-sm font-bold hover:bg-neutral-100"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        <div className="mt-6 space-y-5">

          {artworks.map((artwork) => (

            <div
              key={artwork.id}
              className="border border-black/10 bg-white p-6"
            >

              <div className="flex flex-wrap items-start justify-between gap-5">

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
                    <FileText size={23} />
                  </div>

                  <div>
                    <h3 className="font-black text-[#171717]">
                      {artwork.file_name}
                    </h3>

                    <p className="mt-2 text-sm text-neutral-500">
                      {artwork.order?.product_name || "Product order"}
                    </p>

                    <p className="mt-1 text-xs text-neutral-400">
                      Quantity: {artwork.order?.quantity ?? "-"}
                    </p>

                    <p className="mt-1 text-xs text-neutral-400">
                      Submitted:{" "}
                      {new Date(artwork.created_at).toLocaleString("en-IN")}
                    </p>

                    <p className="mt-1 text-xs text-neutral-400">
                      Order ID: {artwork.order_id.slice(0, 8)}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-3 py-2 text-xs font-bold capitalize ${
                    artwork.status === "approved"
                      ? "bg-green-50 text-green-700"
                      : artwork.status === "revision_requested"
                        ? "bg-red-50 text-red-700"
                        : "bg-orange-50 text-orange-700"
                  }`}
                >
                  {artwork.status.replace("_", " ")}
                </span>

              </div>

              <div className="mt-6 flex flex-wrap gap-3">

                <button
                  onClick={() => openPreview(artwork)}
                  className="flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold hover:bg-neutral-100"
                >
                  <Eye size={16} /> Preview
                </button>

                <button
                  onClick={() => downloadArtwork(artwork)}
                  className="flex items-center gap-2 border border-black/15 px-4 py-3 text-sm font-bold hover:bg-neutral-100"
                >
                  <Download size={16} /> Open file
                </button>

              </div>

              <div className="mt-6 border-t border-black/10 pt-5">

                <label className="text-sm font-bold">
                  Admin feedback
                </label>

                <textarea
                  value={notes[artwork.id] ?? artwork.admin_note ?? ""}
                  onChange={(e) =>
                    setNotes((previous) => ({
                      ...previous,
                      [artwork.id]: e.target.value,
                    }))
                  }
                  placeholder="Write feedback or revision instructions..."
                  rows={3}
                  className="mt-3 w-full border border-black/15 bg-[#f9f9f7] p-4 text-sm text-[#171717] outline-none focus:border-[#e65b35]"
                />

                <div className="mt-4 flex flex-wrap gap-3">

                  <button
                    disabled={updating === artwork.id || artwork.status === "approved"}
                    onClick={() => reviewArtwork(artwork, "approved")}
                    className="flex items-center gap-2 bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />
                    {updating === artwork.id ? "Saving..." : "Approve artwork"}
                  </button>

                  <button
                    disabled={updating === artwork.id}
                    onClick={() =>
                      reviewArtwork(artwork, "revision_requested")
                    }
                    className="flex items-center gap-2 bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <XCircle size={17} /> Request revision
                  </button>

                </div>

              </div>

            </div>

          ))}

          {artworks.length === 0 && (
            <div className="border border-black/10 bg-white py-20 text-center">
              <FileText size={40} className="mx-auto text-neutral-300" />
              <h3 className="mt-5 font-bold">No artwork submitted yet</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Customer artwork submissions will appear here.
              </p>
            </div>
          )}

        </div>

      </div>

      {/* Preview modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5"
          onClick={() => setPreview(null)}
        >
          <div className="relative h-[85vh] w-full max-w-5xl bg-white p-3">
            <button
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 z-10 bg-black px-4 py-2 text-sm font-bold text-white"
            >
              Close
            </button>

            <iframe
              src={preview}
              title="Artwork preview"
              className="h-full w-full"
            />
          </div>
        </div>
      )}

    </main>
  );
}
