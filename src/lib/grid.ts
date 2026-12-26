// Constants

export const PAGE_COLUMNS = 8;
export const WIDE_COLUMNS = 12;

// Helpers

export function gridMetrics(grid: HTMLElement) {
  const styles = getComputedStyle(grid);
  const tracks = styles.gridTemplateColumns.split(" ");
  const column = parseFloat(tracks[0]) || 0;
  const gutter = parseFloat(styles.columnGap) || 0;

  return {
    column,
    columns: tracks.length,
    width: (span: number) => span * column + (span - 1) * gutter,
  };
}

export function rowWidth(row: HTMLElement, gap: number) {
  const items = Array.from(row.children) as HTMLElement[];
  const content = items.reduce((sum, item) => sum + item.offsetWidth, 0);

  return content + gap * Math.max(items.length - 1, 0);
}
