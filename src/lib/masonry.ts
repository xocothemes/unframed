export interface Column {
  items: number[];
  /** In units of column width. */
  height: number;
}

/**
 * Deals each photograph, in order, to whichever column is shortest. The last
 * two rows' worth go tallest first, which evens out the columns so that
 * `balance` has little left to crop.
 */
export const deal = (ratios: number[], count: number): Column[] => {
  const columns: Column[] = Array.from({ length: count }, () => ({ items: [], height: 0 }));
  const order = ratios.map((_, index) => index);
  const tail = order.splice(Math.max(order.length - count * 2, count));
  tail.sort((a, b) => ratios[b] - ratios[a]);

  [...order, ...tail].forEach((index) => {
    const shortest = columns.reduce((best, column) => (column.height < best.height - 0.001 ? column : best));
    shortest.items.push(index);
    shortest.height += ratios[index];
  });
  return columns;
};

/**
 * The scale that brings each column to the mean pixel height, so the wall ends
 * flush. Empty columns are left out, or a short wall would be squashed.
 */
export const balance = (columns: Column[], width: number, gap: number): number[] => {
  const gaps = (column: Column) => gap * (column.items.length - 1);
  const filled = columns.filter((column) => column.items.length);
  const target = filled.reduce((sum, column) => sum + width * column.height + gaps(column), 0) / filled.length;

  return columns.map((column) => (column.height ? (target - gaps(column)) / (width * column.height) : 1));
};
