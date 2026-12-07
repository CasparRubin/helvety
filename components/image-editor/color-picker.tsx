"use client";

import { useId } from "react";

import {
  COLOR_PRESETS,
  normalizeHexColor,
} from "@/lib/image-editor/editor-types";

interface ColorPickerProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (hex: string) => void;
}

/** Brand 12-swatch color picker + custom native color input (matches Screen Tools). */
export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const inputId = useId();
  const normalized = normalizeHexColor(value);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-muted-foreground text-xs font-medium"
        >
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground font-mono text-[11px]">
            {normalized}
          </span>
          <label
            htmlFor={inputId}
            className="border-border relative flex size-5 cursor-pointer items-center justify-center overflow-hidden rounded-md border shadow-xs transition-transform hover:scale-105"
            style={{ backgroundColor: normalized }}
            title="Pick custom color"
          >
            <input
              id={inputId}
              type="color"
              value={normalized}
              onChange={(event) => onChange(event.target.value.toUpperCase())}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </label>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-1.5">
        {COLOR_PRESETS.map((preset) => {
          const active = normalized === preset.hex;
          return (
            <button
              key={preset.hex}
              type="button"
              title={`${preset.name} (${preset.hex})`}
              aria-label={preset.name}
              aria-pressed={active}
              onClick={() => onChange(preset.hex)}
              className={`h-6 w-full rounded-md border transition-all ${
                active
                  ? "border-foreground ring-ring scale-105 ring-2"
                  : "border-border hover:border-foreground/50 hover:scale-105"
              }`}
              style={{ backgroundColor: preset.hex }}
            />
          );
        })}
      </div>
    </div>
  );
}
