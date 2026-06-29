import React from "react";

interface TagChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  variant?: "filter" | "post";
}

export function TagChip({ label, active, onClick, variant = "post" }: TagChipProps) {
  const cls = [
    "as-tag",
    variant === "filter" ? "as-tag--filter" : "",
    active ? "as-tag--active" : "",
  ].filter(Boolean).join(" ");

  return (
    <button type="button" className={cls} onClick={onClick}>
      #{label}
    </button>
  );
}
