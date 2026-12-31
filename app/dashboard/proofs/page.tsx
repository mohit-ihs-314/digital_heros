
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText, Eye, CheckCircle2, RefreshCw } from "lucide-react";

export default function CustomerProofsPage() {
  const router = useRouter();

  const [proofs, setProofs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data, error } = await supabase
        .from("proofs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) setMessage(error.message);
      setProofs(data || []);
      setLoading(false);
    }

    load();
  }, [router]);

  async function preview(path: string) {
    const { data, error } = await supabase.storage
      .from("proofs")
      .createSignedUrl(path, 300);

    if (error) {
      setMessage(error.message);
      return;
    }

    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function respond(
    proof: any,
    status: "approved" | "revision_requested"
  ) {
    setBusy(proof.id);
    setMessage("");

    const note = notes[proof.id] || "";

    const { error } = await supabase
      .from("proofs")
      .update({
        status,
        customer_note: note,
      })
      .eq("id", proof.id)
      .eq("user_id", proof.user_id);

    if (error) {
      setMessage(error.message);
      setBusy(null);
      return;
    }

    if (status === "approved") {
      const { error: orderError } = await supabase
        .from("orders")
        .update({ status: "production" })
        .eq("id", proof.order_id)
        .eq("user_id", proof.user_id);

      if (orderError) {
        setMessage(orderError.message);
        setBusy(null);
        return;
      }
    }

    setProofs((previous) =>
      previous.map((item) =>
        item.id === proof.id
          ? { ...item, status, customer_note: note }
          : item
      )
    );

    setMessage(
      status === "approved"
        ? "Proof approved! Your order is ready for production."
        : "Revision requested successfully."
    );

    setBusy(null);
  }

  if (loading) {
    return <div className="p-20 text-center text-[#171717]">Loading proofs...</div>;
  }

  return (
    <main className="min-h-screen bg-[#f6f5f1] px-6 py-12 text-[#171717]">
      <div className="mx-auto max-w-4xl">

        <Link href="/dashboard" className="text-sm font-bold text-neutral-500">
          ← Customer dashboard
        </Link>

        <p className="mt-9 text-xs font-bold tracking-widest text-[#e65b35]">
          CUSTOMER APPROVAL
        </p>

        <h1 className="mt-3 text-4xl font-black">Your print proofs.</h1>

        <p className="mt-3 text-sm text-neutral-500">
          Review your proofs and approve them before production.
        </p>

        {message && (
          <div className="mt-6 border border-black/10 bg-white p-4 text-sm">
            {message}
          </div>
        )}

        <div className="mt-8 space-y-5">
          {proofs.map((proof) => (
            <div key={proof.id} className="border border-black/10 bg-white p-7">

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <FileText className="text-[#e65b35]" size={30} />
                  <div>
                    <h3 className="font-black">{proof.file_name}</h3>
                    <p className="mt-1 text-xs text-neutral-500">
                      {new Date(proof.created_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>

                <span className="bg-orange-50 px-3 py-2 text-xs font-bold capitalize text-orange-700">
                  {proof.status.replace("_", " ")}
                </span>
              </div>

              <button
                onClick={() => preview(proof.file_path)}
                className="mt-6 flex items-center gap-2 border border-black/15 px-5 py-3 text-sm font-bold hover:bg-neutral-100"
              >
                <Eye size={17} /> View proof
              </button>

              {proof.status === "pending" && (
                <>
                  <textarea
                    value={notes[proof.id] || ""}
                    onChange={(e) =>
                      setNotes((previous) => ({
                        ...previous,
                        [proof.id]: e.target.value,
                      }))
                    }
                    placeholder="Optional feedback or requested changes..."
                    className="mt-6 w-full border border-black/15 bg-[#f9f9f7] p-4 text-sm text-[#171717] outline-none"
                    rows={3}
                  />

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      disabled={busy === proof.id}
                      onClick={() => respond(proof, "approved")}
                      className="flex items-center gap-2 bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800 disabled:opacity-50"
                    >
                      <CheckCircle2 size={17} />
                      Approve proof
                    </button>

                    <button
                      disabled={busy === proof.id}
                      onClick={() => respond(proof, "revision_requested")}
                      className="bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Request changes
                    </button>
                  </div>
                </>
              )}

              {proof.customer_note && (
                <p className="mt-5 bg-[#f6f5f1] p-4 text-sm">
                  **Your feedback:** {proof.customer_note}
                </p>
              )}

            </div>
          ))}

          {proofs.length === 0 && (
            <div className="border border-black/10 bg-white py-16 text-center">
              <FileText className="mx-auto text-neutral-300" size={38} />
              <p className="mt-4 font-bold">No proofs available</p>
              <p className="mt-2 text-sm text-neutral-500">
                Your proofs will appear here when the admin uploads them.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
