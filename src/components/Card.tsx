import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-2xl shadow-lg p-6 transition hover:shadow-xl ${className}`}>
      {children}
    </div>
  );
}
