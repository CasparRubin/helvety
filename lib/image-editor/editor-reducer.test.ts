import { describe, expect, it } from "vitest";

import {
  createArrowElement,
  createBorderElement,
  editorReducer,
  initialEditorState,
} from "./editor-reducer";
import { COLOR_PRESETS, normalizeHexColor } from "./editor-types";

describe("editorReducer", () => {
  it("toggles element visibility cleanly from default visible", () => {
    const border = createBorderElement(10, 20, 100, 50);
    const added = editorReducer(initialEditorState, {
      type: "ADD_ELEMENT",
      element: border,
    });

    const hidden = editorReducer(added, {
      type: "TOGGLE_VISIBILITY",
      id: border.id,
    });
    expect(hidden.elements[0]?.visible).toBe(false);

    const shown = editorReducer(hidden, {
      type: "TOGGLE_VISIBILITY",
      id: border.id,
    });
    expect(shown.elements[0]?.visible).toBe(true);
  });

  it("duplicates rect and arrow elements with an offset and selects the copy", () => {
    const border = createBorderElement(10, 20, 100, 50);
    const arrow = createArrowElement(0, 0, 50, 50);
    let state = editorReducer(initialEditorState, {
      type: "ADD_ELEMENT",
      element: border,
    });
    state = editorReducer(state, { type: "ADD_ELEMENT", element: arrow });

    const dupBorder = editorReducer(state, {
      type: "DUPLICATE_ELEMENT",
      id: border.id,
    });
    expect(dupBorder.elements).toHaveLength(3);
    const copiedBorder = dupBorder.elements[2];
    expect(copiedBorder?.type).toBe("border");
    expect(copiedBorder?.id).not.toBe(border.id);
    expect(dupBorder.selectedId).toBe(copiedBorder?.id);
    if (copiedBorder?.type === "border") {
      expect(copiedBorder.x).toBe(26);
      expect(copiedBorder.y).toBe(36);
    }

    const dupArrow = editorReducer(dupBorder, {
      type: "DUPLICATE_ELEMENT",
      id: arrow.id,
    });
    const copiedArrow = dupArrow.elements[3];
    expect(copiedArrow?.type).toBe("arrow");
    if (copiedArrow?.type === "arrow") {
      expect(copiedArrow.points).toEqual([16, 16, 66, 66]);
    }
  });

  it("nudges rect and arrow elements by dx and dy", () => {
    const border = createBorderElement(10, 20, 100, 50);
    const arrow = createArrowElement(5, 5, 25, 35);
    let state = editorReducer(initialEditorState, {
      type: "ADD_ELEMENT",
      element: border,
    });
    state = editorReducer(state, { type: "ADD_ELEMENT", element: arrow });

    state = editorReducer(state, {
      type: "NUDGE_ELEMENT",
      id: border.id,
      dx: 10,
      dy: -5,
    });
    state = editorReducer(state, {
      type: "NUDGE_ELEMENT",
      id: arrow.id,
      dx: -2,
      dy: 3,
    });

    const movedBorder = state.elements[0];
    const movedArrow = state.elements[1];
    if (movedBorder?.type === "border") {
      expect(movedBorder.x).toBe(20);
      expect(movedBorder.y).toBe(15);
    }
    if (movedArrow?.type === "arrow") {
      expect(movedArrow.points).toEqual([3, 8, 23, 38]);
    }
  });

  it("restores snapshots and clears selectedId if element no longer exists", () => {
    const border = createBorderElement(10, 20, 100, 50);
    const added = editorReducer(initialEditorState, {
      type: "ADD_ELEMENT",
      element: border,
    });
    expect(added.selectedId).toBe(border.id);

    const restored = editorReducer(added, {
      type: "RESTORE_SNAPSHOT",
      elements: [],
      crop: null,
    });
    expect(restored.elements).toHaveLength(0);
    expect(restored.selectedId).toBeNull();
  });

  it("exposes the Helvety brand palette starting with Helvety Fuchsia", () => {
    expect(COLOR_PRESETS[0]?.hex).toBe("#FF0066");
    expect(COLOR_PRESETS).toHaveLength(12);
    expect(normalizeHexColor("#ff0066")).toBe("#FF0066");
    expect(normalizeHexColor("invalid", "#000000")).toBe("#000000");
  });
});
