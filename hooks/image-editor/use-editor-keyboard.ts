"use client";

import { useEffect } from "react";

import type { EditorTool } from "@/lib/image-editor/editor-types";

/** Options for {@link useEditorKeyboard}. */
interface UseEditorKeyboardOptions {
  readonly enabled: boolean;
  readonly onDelete: () => void;
  readonly onEscape: () => void;
  readonly onUndo: () => void;
  readonly onRedo: () => void;
  readonly onDuplicate: () => void;
  readonly onFitToView: () => void;
  readonly onSelectTool: (tool: EditorTool) => void;
  readonly onNudge: (dx: number, dy: number) => void;
}

const TOOL_SHORTCUTS: Record<string, EditorTool> = {
  v: "select",
  t: "text",
  a: "arrow",
  b: "border",
  h: "highlight",
  u: "blur",
  c: "crop",
  r: "resize",
};

/** Wires keyboard shortcuts matching Helvety Screen Tools, ignoring text inputs. */
export function useEditorKeyboard({
  enabled,
  onDelete,
  onEscape,
  onUndo,
  onRedo,
  onDuplicate,
  onFitToView,
  onSelectTool,
  onNudge,
}: UseEditorKeyboardOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }

      const ctrl = event.ctrlKey || event.metaKey;
      const key = event.key.toLowerCase();

      if (ctrl && key === "z") {
        event.preventDefault();
        if (event.shiftKey) {
          onRedo();
        } else {
          onUndo();
        }
        return;
      }

      if (ctrl && key === "y") {
        event.preventDefault();
        onRedo();
        return;
      }

      if (ctrl && key === "d") {
        event.preventDefault();
        onDuplicate();
        return;
      }

      if (ctrl && key === "0") {
        event.preventDefault();
        onFitToView();
        return;
      }

      if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        onDelete();
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
        return;
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
      ) {
        event.preventDefault();
        const step = event.shiftKey ? 10 : 1;
        const dx =
          event.key === "ArrowLeft"
            ? -step
            : event.key === "ArrowRight"
              ? step
              : 0;
        const dy =
          event.key === "ArrowUp"
            ? -step
            : event.key === "ArrowDown"
              ? step
              : 0;
        onNudge(dx, dy);
        return;
      }

      if (!ctrl && !event.altKey) {
        const nextTool = TOOL_SHORTCUTS[key];
        if (nextTool) {
          event.preventDefault();
          onSelectTool(nextTool);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    enabled,
    onDelete,
    onDuplicate,
    onEscape,
    onFitToView,
    onNudge,
    onRedo,
    onSelectTool,
    onUndo,
  ]);
}
