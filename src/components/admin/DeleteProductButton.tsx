"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import { deleteProduct } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface DeleteProductButtonProps {
  /** Any of the product's codes; the whole product is deleted */
  productCode: string;
  /** The product's name, without a variant name */
  productName: string;
  /** Miniatures lose every variant, so the warning says so */
  isMiniature: boolean;
}

/** Admin control that permanently deletes a discontinued product, after confirmation */
export default function DeleteProductButton({
  productCode,
  productName,
  isMiniature,
}: DeleteProductButtonProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!open || deleting) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, deleting]);

  async function handleDelete() {
    setDeleting(true);
    const result = await deleteProduct(productCode);
    if (result.ok) {
      toast(`${productName} was deleted`, "success");
      // This page no longer exists, so don't leave it in the browser history
      router.replace("/");
    } else {
      setDeleting(false);
      toast(result.error);
    }
  }

  return (
    <>
      <Button variant="ghost" className="text-red-700" onClick={() => setOpen(true)}>
        Delete Product
      </Button>

      {open &&
        createPortal(
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => !deleting && setOpen(false)}
              aria-hidden="true"
            />
            <div
              className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-product-title"
              aria-describedby="delete-product-warning"
            >
              <Card className="w-full max-w-md pointer-events-auto">
                <div className="p-6 space-y-4">
                  <h2 id="delete-product-title" className="text-lg font-bold text-gray-900">
                    Delete {productName}?
                  </h2>
                  <div id="delete-product-warning" className="space-y-2 text-sm text-gray-700">
                    <p>
                      {isMiniature
                        ? "This deletes the miniature with all of its variants and photos."
                        : "This deletes the product and its photos."}{" "}
                      It can&apos;t be undone.
                    </p>
                    <p>
                      Proof of licensing files stay on the server, and deleted product codes
                      aren&apos;t used again.
                    </p>
                    <p>To only hide it from customers, archive it instead.</p>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <Button variant="ghost" onClick={() => setOpen(false)} disabled={deleting} autoFocus>
                      Cancel
                    </Button>
                    <Button
                      variant="ghost"
                      className="border border-red-300 bg-red-50 text-red-700"
                      onClick={handleDelete}
                      disabled={deleting}
                    >
                      {deleting ? "Deleting…" : "Delete"}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
