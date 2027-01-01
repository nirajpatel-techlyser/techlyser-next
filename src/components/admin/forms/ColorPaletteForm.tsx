"use client";

import { useState, useTransition } from "react";
import { updateColorPalette } from "@/actions/color-palette";
import {
  COLOR_PALETTES,
  type ColorPalette,
  type ColorPaletteId,
} from "@/lib/color-palettes";

type ColorPaletteFormProps = {
  initialPaletteId: ColorPaletteId;
};

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
      <span
        className="h-5 w-5 rounded-full border border-slate-200 shadow-inner"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      {label}
    </span>
  );
}

function PaletteCard({
  palette,
  active,
  pending,
  onSelect,
}: {
  palette: ColorPalette;
  active: boolean;
  pending: boolean;
  onSelect: (id: ColorPaletteId) => void;
}) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${
        active
          ? "border-primary ring-2 ring-primary/20"
          : "border-slate-200"
      }`}
    >
      <div
        className="flex h-28 items-center justify-center px-6"
        style={{ backgroundColor: palette.colors.backgroundDark }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={palette.logos.onDark}
          alt={`${palette.name} logo on dark`}
          className="h-12 w-auto object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold text-slate-900">{palette.name}</p>
            <p className="mt-1 text-sm text-slate-600">{palette.description}</p>
          </div>
          {active ? (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
              Active
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Swatch color={palette.colors.ink} label="Ink" />
          <Swatch color={palette.colors.cream} label="Cream" />
          <Swatch color={palette.colors.primary} label="Orange" />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            disabled={pending || active}
            onClick={() => onSelect(palette.id)}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {active ? "Selected" : "Use this palette"}
          </button>
          {palette.kitZip ? (
            <a
              href={palette.kitZip}
              download
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Download logos
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function ColorPaletteForm({
  initialPaletteId,
}: ColorPaletteFormProps) {
  const [paletteId, setPaletteId] = useState<ColorPaletteId>(initialPaletteId);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function selectPalette(id: ColorPaletteId) {
    const previous = paletteId;
    setError("");
    setMessage("");
    setPaletteId(id);

    startTransition(async () => {
      const result = await updateColorPalette(id);
      if (!result.success) {
        setPaletteId(previous);
        setError(result.error || "Could not save the palette.");
        return;
      }
      setMessage(`${COLOR_PALETTES.find((item) => item.id === id)?.name} is now active on the public site.`);
    });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {COLOR_PALETTES.map((palette) => (
          <PaletteCard
            key={palette.id}
            palette={palette}
            active={palette.id === paletteId}
            pending={pending}
            onSelect={selectPalette}
          />
        ))}
      </div>
      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </p>
      ) : null}
    </div>
  );
}
