"use client";

import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { deleteLicenseProof, listLicenseProofs, uploadLicenseProofs } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { LicenseProof } from "@/lib/types";
import Input from "@/components/ui/Input";
import ProofFileInput from "./ProofFileInput";

/**
 * Admin-only proof that a third-party model may be sold: screenshots, agreements,
 * receipts. Shared by every variant, and every change saves right away.
 */
export default function LicenseProofs({ productCode }: { productCode: string }) {
  const { toast } = useToast();
  const [proofs, setProofs] = useState<LicenseProof[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  // Remounts the file input so the same file can be picked again
  const [inputKey, setInputKey] = useState(0);

  const load = useCallback(async () => {
    const result = await listLicenseProofs(productCode);
    if (result.ok) {
      setProofs(result.data.proofs);
      setLoadError(null);
    } else {
      setLoadError(result.error);
    }
  }, [productCode]);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(files: File[]) {
    if (files.length === 0) return;
    setBusy(true);
    const result = await uploadLicenseProofs(productCode, files, note);
    setBusy(false);
    setInputKey((key) => key + 1);
    if (result.ok) {
      setProofs(result.data.proofs);
      setNote("");
      toast("Proof saved", "success");
    } else {
      toast(result.error);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    const result = await deleteLicenseProof(productCode, id);
    setBusy(false);
    setConfirmId(null);
    if (result.ok) {
      toast("Proof deleted", "success");
      load();
    } else {
      toast(result.error);
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-medium text-gray-700">Proof of licensing</h3>
        <p className="text-xs text-neutral mt-0.5">
          Only admins can see these. Files save as soon as you choose them.
        </p>
      </div>

      {loadError ? (
        <p className="text-sm text-red-600">Couldn&apos;t load proof files: {loadError}</p>
      ) : proofs === null ? (
        <p className="text-sm text-neutral">Loading…</p>
      ) : proofs.length === 0 ? (
        <p className="text-sm text-neutral">No proof saved yet.</p>
      ) : (
        <ul className="divide-y divide-neutral/15 rounded-lg border border-neutral/15">
          {proofs.map((proof) => (
            <li key={proof.id} className="flex items-center justify-between gap-3 px-3 py-2">
              <div className="min-w-0">
                <a
                  href={endpoints.licenseProofFile(productCode, proof.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-sm font-medium text-primary hover:underline"
                >
                  {proof.fileName}
                </a>
                <p className="truncate text-xs text-neutral">
                  Added {new Date(proof.uploadedAt).toLocaleDateString()}
                  {proof.note && ` · ${proof.note}`}
                </p>
              </div>
              {confirmId === proof.id ? (
                <div className="flex shrink-0 gap-1 text-xs">
                  <button
                    type="button"
                    className="rounded px-1.5 py-1 font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    onClick={() => remove(proof.id)}
                    disabled={busy}
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    className="rounded px-1.5 py-1 text-neutral-dark hover:bg-neutral/10 disabled:opacity-50"
                    onClick={() => setConfirmId(null)}
                    disabled={busy}
                  >
                    Keep
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="shrink-0 rounded px-1.5 py-1 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"
                  onClick={() => setConfirmId(proof.id)}
                  disabled={busy}
                  aria-label={`Delete ${proof.fileName}`}
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <Input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Note for the next upload (optional)"
        aria-label="Note for the next proof upload"
        maxLength={500}
      />
      <ProofFileInput key={inputKey} id="license-proof-upload" onSelect={upload} disabled={busy} />
    </div>
  );
}
