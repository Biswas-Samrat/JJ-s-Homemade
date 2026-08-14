import React from "react";

export default function SectionHeading({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-slate-600 mt-1">{subtitle}</p>
    </div>
  );
}
