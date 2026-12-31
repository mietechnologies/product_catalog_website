"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { setProductArchived } from "@/lib/api/client";
import Button from "@/components/ui/Button";

interface ArchiveProductButtonProps {
  /** Any of the product's codes; the whole product is archived or restored */
  productCode: string;
  /** The product's name, without a variant name */
  productName: string;
  archived: boolean;
  onSuccess: () => void;
}

/** Admin control that hides a product from customers, or brings it back */
export default function ArchiveProductButton({
  productCode,
  productName,
  archived,
  onSuccess,
}: ArchiveProductButtonProps) {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  async function handleClick() {
    setSaving(true);
    const result = await setProductArchived(productCode, !archived);
    setSaving(false);
    if (result.ok) {
      toast(`${productName} was ${archived ? "restored" : "archived"}`, "success");
      onSuccess();
    } else {
      toast(result.error);
    }
  }

  return (
    <Button variant="ghost" onClick={handleClick} disabled={saving}>
      {archived ? "Restore Product" : "Archive Product"}
    </Button>
  );
}
