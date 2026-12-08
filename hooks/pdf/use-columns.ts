import * as React from "react";

import { BREAKPOINTS, COLUMNS } from "@/lib/pdf/constants";

/**
 * Gets the default column count based on screen size.
 *
 * @returns The default number of columns for the current screen width
 */
function getDefaultColumns(): number {
  if (typeof window === "undefined") return COLUMNS.DEFAULT_MEDIUM;
  const width = window.innerWidth;
  if (width >= BREAKPOINTS.FOUR_COLUMN_DEFAULT) return COLUMNS.DEFAULT_XL;
  if (width >= BREAKPOINTS.THREE_COLUMN_DEFAULT) return COLUMNS.DEFAULT_LARGE;
  if (width >= BREAKPOINTS.TWO_COLUMN_DEFAULT) return COLUMNS.DEFAULT_MEDIUM;
  return COLUMNS.DEFAULT_SMALL;
}

/**
 * Custom hook to manage the PDF grid column count.
 *
 * Starts from a screen-size default. A column count chosen by the user is kept
 * in memory for the session and applies whenever the column control is
 * available (large screens); nothing is persisted.
 *
 * @returns A tuple of [columns, setColumns] where columns can be undefined during initialization
 */
export function useColumns(): [number | undefined, (columns: number) => void] {
  const [columns, setColumns] = React.useState<number | undefined>(undefined);
  const chosenColumns = React.useRef<number | null>(null);

  React.useEffect(() => {
    const update = (): void => {
      const isLarge = window.innerWidth >= BREAKPOINTS.MULTI_COLUMN;
      setColumns(
        isLarge && chosenColumns.current !== null
          ? chosenColumns.current
          : getDefaultColumns()
      );
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleColumnsChange = React.useCallback((newColumns: number) => {
    chosenColumns.current = newColumns;
    setColumns(newColumns);
  }, []);

  return [columns, handleColumnsChange];
}
