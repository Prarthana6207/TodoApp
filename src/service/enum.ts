export enum SortMode {
  MostRecent = 'mostRecent',
  Id = 'id',
}

export type FilterState = {
  all: boolean;
  active: boolean;
  done: boolean;
};

export const STORAGE_KEYS = {
  sortMode: 'sortMode',
  filters: 'filters',
} as const;

export const PAGE_SIZE = 10;

export const DEFAULT_FILTERS: FilterState = {
  all: true,
  active: true,
  done: true,
};

export function parseSortMode(raw: string | undefined): SortMode | null {
  if (raw === SortMode.MostRecent || raw === SortMode.Id) {
    return raw;
  }
  return null;
}
