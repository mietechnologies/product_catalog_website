/** File types the backend accepts as proof of licensing. */
const PROOF_ACCEPT = ".png,.jpg,.jpeg,.webp,.gif,.heic,.pdf,.txt,.eml,.doc,.docx";

interface ProofFileInputProps {
  id: string;
  onSelect: (files: File[]) => void;
  disabled?: boolean;
}

export default function ProofFileInput({ id, onSelect, disabled }: ProofFileInputProps) {
  return (
    <input
      id={id}
      type="file"
      multiple
      accept={PROOF_ACCEPT}
      disabled={disabled}
      onChange={(e) => onSelect(Array.from(e.target.files ?? []))}
      className="block w-full text-sm text-neutral file:mr-3 file:rounded-lg file:border-0 file:bg-primary/10 file:px-3 file:py-2 file:text-sm file:font-medium file:text-primary"
    />
  );
}
