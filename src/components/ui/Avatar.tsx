import React from "react";

const COLORS = ["#00D166","#00C2E0","#9B20E8","#E8A020","#E82020"];

/** Devuelve un color determinista basado en el id o nickName */
export function avatarColor(seed: string | number): string {
  const n = typeof seed === "number" ? seed : seed.charCodeAt(0);
  return COLORS[n % COLORS.length];
}

/** Devuelve las iniciales de un nickName */
export function initials(nickName: string): string {
  return nickName.slice(0, 2).toUpperCase();
}

interface AvatarProps {
  nickName: string;
  color?: string;
  size?: "sm" | "md" | "lg";
}

export function Avatar({ nickName, color, size = "md" }: AvatarProps) {
  const bg = color ?? avatarColor(nickName);
  const sz =
    size === "sm" ? { width: 32, height: 32, fontSize: "0.75rem" } :
    size === "lg" ? { width: 80, height: 80, fontSize: "1.5rem" } :
                   { width: 40, height: 40, fontSize: "0.875rem" };

  return (
    <div
      style={{
        ...sz,
        backgroundColor: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--as-font-display, sans-serif)",
        fontWeight: 800,
        color: "#fff",
        flexShrink: 0,
      }}
    >
      {initials(nickName)}
    </div>
  );
}
