"use client";

import { useCallback, useReducer } from "react";

import {
  editorReducer,
  initialEditorState,
  type EditorAction,
} from "@/lib/image-editor/editor-reducer";

import type {
  CropRect,
  EditorElement,
  EditorState,
  EditorTool,
} from "@/lib/image-editor/editor-types";

const MAX_HISTORY = 50;

interface EditorSnapshot {
  readonly elements: EditorElement[];
  readonly crop: CropRect | null;
}

interface HistoryState {
  readonly present: EditorState;
  readonly past: readonly EditorSnapshot[];
  readonly future: readonly EditorSnapshot[];
  readonly lastCoalesceKey: string | null;
}

type HistoryAction =
  | EditorAction
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "CLEAR_HISTORY" };

const initialHistoryState: HistoryState = {
  present: initialEditorState,
  past: [],
  future: [],
  lastCoalesceKey: null,
};

function takeSnapshot(state: EditorState): EditorSnapshot {
  return { elements: state.elements, crop: state.crop };
}

function isHistoryTracked(action: EditorAction): boolean {
  switch (action.type) {
    case "SELECT":
    case "SET_TOOL":
    case "RESTORE_SNAPSHOT":
      return false;
    default:
      return true;
  }
}

function coalesceKeyFor(action: EditorAction): string | null {
  if (action.type === "UPDATE_ELEMENT") {
    const keys = Object.keys(action.patch).sort().join(",");
    return `update:${action.id}:${keys}`;
  }
  if (action.type === "SYNC_HIGHLIGHT_DIM") {
    return "sync-dim";
  }
  return null;
}

function historyReducer(
  history: HistoryState,
  action: HistoryAction
): HistoryState {
  if (action.type === "CLEAR_HISTORY") {
    return {
      present: initialEditorState,
      past: [],
      future: [],
      lastCoalesceKey: null,
    };
  }

  if (action.type === "UNDO") {
    if (history.past.length === 0) return history;
    const previous = history.past[history.past.length - 1];
    if (!previous) return history;
    const nextPresent = editorReducer(history.present, {
      type: "RESTORE_SNAPSHOT",
      elements: previous.elements,
      crop: previous.crop,
    });
    return {
      present: nextPresent,
      past: history.past.slice(0, -1),
      future: [takeSnapshot(history.present), ...history.future].slice(
        0,
        MAX_HISTORY
      ),
      lastCoalesceKey: null,
    };
  }

  if (action.type === "REDO") {
    if (history.future.length === 0) return history;
    const next = history.future[0];
    if (!next) return history;
    const nextPresent = editorReducer(history.present, {
      type: "RESTORE_SNAPSHOT",
      elements: next.elements,
      crop: next.crop,
    });
    return {
      present: nextPresent,
      past: [...history.past, takeSnapshot(history.present)].slice(
        -MAX_HISTORY
      ),
      future: history.future.slice(1),
      lastCoalesceKey: null,
    };
  }

  const nextPresent = editorReducer(history.present, action);

  if (!isHistoryTracked(action)) {
    return {
      ...history,
      present: nextPresent,
      lastCoalesceKey: null,
    };
  }

  if (
    nextPresent.elements === history.present.elements &&
    nextPresent.crop === history.present.crop
  ) {
    return { ...history, present: nextPresent };
  }

  const key = coalesceKeyFor(action);
  if (key !== null && key === history.lastCoalesceKey) {
    return {
      ...history,
      present: nextPresent,
      future: [],
    };
  }

  return {
    present: nextPresent,
    past: [...history.past, takeSnapshot(history.present)].slice(-MAX_HISTORY),
    future: [],
    lastCoalesceKey: key,
  };
}

/** Editor state with bounded undo/redo history and memoized action dispatchers. */
export function useEditorState() {
  const [history, dispatch] = useReducer(historyReducer, initialHistoryState);

  const setTool = useCallback((tool: EditorTool) => {
    dispatch({ type: "SET_TOOL", tool });
  }, []);

  const select = useCallback((id: string | null) => {
    dispatch({ type: "SELECT", id });
  }, []);

  const setCrop = useCallback((crop: CropRect | null) => {
    dispatch({ type: "SET_CROP", crop });
  }, []);

  const resetAnnotations = useCallback(() => {
    dispatch({ type: "RESET_ANNOTATIONS" });
  }, []);

  const clearHistory = useCallback(() => {
    dispatch({ type: "CLEAR_HISTORY" });
  }, []);

  const undo = useCallback(() => {
    dispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: "REDO" });
  }, []);

  const dispatchAction = useCallback((action: EditorAction) => {
    dispatch(action);
  }, []);

  return {
    state: history.present,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undo,
    redo,
    dispatch: dispatchAction,
    setTool,
    select,
    setCrop,
    resetAnnotations,
    clearHistory,
  };
}
