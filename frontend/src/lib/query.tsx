"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type QueryKey = readonly unknown[];

type CacheEntry = {
  data?: unknown;
  error: unknown;
  settled: boolean;
  key: QueryKey;
};

function serializeKey(key: QueryKey): string {
  return JSON.stringify(key);
}

function isPrefixMatch(prefix: QueryKey, target: QueryKey): boolean {
  if (prefix.length > target.length) return false;
  return prefix.every((part, i) => JSON.stringify(part) === JSON.stringify(target[i]));
}

export class QueryClient {
  private entries = new Map<string, CacheEntry>();
  private listeners = new Map<string, Set<() => void>>();
  private generation = 0;

  getEntry(keyStr: string): CacheEntry | undefined {
    return this.entries.get(keyStr);
  }

  getGeneration(): number {
    return this.generation;
  }

  setEntry(key: QueryKey, patch: Partial<CacheEntry>): CacheEntry {
    const keyStr = serializeKey(key);
    const prev = this.entries.get(keyStr) ?? { error: null, settled: false, key };
    const next: CacheEntry = { ...prev, ...patch, key };
    this.entries.set(keyStr, next);
    return next;
  }

  subscribe(keyStr: string, fn: () => void): () => void {
    let set = this.listeners.get(keyStr);
    if (!set) {
      set = new Set();
      this.listeners.set(keyStr, set);
    }
    set.add(fn);
    return () => {
      set?.delete(fn);
      if (set?.size === 0) this.listeners.delete(keyStr);
    };
  }

  invalidateQueries(opts?: { queryKey?: QueryKey }) {
    const prefix = opts?.queryKey;
    for (const [keyStr, entry] of this.entries.entries()) {
      if (!prefix || isPrefixMatch(prefix, entry.key)) {
        this.entries.set(keyStr, { ...entry, settled: false });
        this.listeners.get(keyStr)?.forEach((fn) => fn());
      }
    }
  }

  async cancelQueries() {
    this.generation += 1;
  }

  clear() {
    this.generation += 1;
    this.entries.clear();
    for (const set of this.listeners.values()) {
      set.forEach((fn) => fn());
    }
  }
}

const QueryClientContext = createContext<QueryClient | null>(null);

export function QueryClientProvider({
  client,
  children,
}: {
  client: QueryClient;
  children: ReactNode;
}) {
  return <QueryClientContext.Provider value={client}>{children}</QueryClientContext.Provider>;
}

export function useQueryClient(): QueryClient {
  const ctx = useContext(QueryClientContext);
  if (!ctx) throw new Error("useQueryClient must be used inside QueryClientProvider");
  return ctx;
}

export function useQuery<T>({
  queryKey,
  queryFn,
  enabled = true,
}: {
  queryKey: QueryKey;
  queryFn: () => Promise<T>;
  enabled?: boolean;
}) {
  const client = useQueryClient();
  const keyStr = serializeKey(queryKey);
  const fnRef = useRef(queryFn);
  fnRef.current = queryFn;

  const keyRef = useRef(queryKey);
  keyRef.current = queryKey;

  const cached = client.getEntry(keyStr);
  const [state, setState] = useState<{
    data: T | undefined;
    error: unknown;
    isLoading: boolean;
    isFetched: boolean;
  }>(() => ({
    data: cached?.data as T | undefined,
    error: cached?.error ?? null,
    isLoading: Boolean(enabled && !cached?.settled && cached?.data === undefined),
    isFetched: Boolean(cached?.settled),
  }));

  const activeFetchRef = useRef(0);

  const run = useCallback(
    async (force = false) => {
      if (!enabled && !force) return;
      const existing = client.getEntry(keyStr);
      if (!force && existing?.settled) {
        setState({
          data: existing.data as T | undefined,
          error: existing.error ?? null,
          isLoading: false,
          isFetched: true,
        });
        return;
      }

      const fetchId = ++activeFetchRef.current;
      const startGen = client.getGeneration();
      setState((prev) => ({
        data: (existing?.data as T | undefined) ?? prev.data,
        error: null,
        isLoading: existing?.data === undefined && prev.data === undefined,
        isFetched: Boolean(existing?.settled),
      }));

      try {
        const data = await fnRef.current();
        if (activeFetchRef.current !== fetchId || client.getGeneration() !== startGen) return;
        client.setEntry(keyRef.current, { data, error: null, settled: true });
        setState({ data, error: null, isLoading: false, isFetched: true });
      } catch (error) {
        if (activeFetchRef.current !== fetchId || client.getGeneration() !== startGen) return;
        client.setEntry(keyRef.current, { error, settled: true });
        setState((prev) => ({
          data: prev.data,
          error,
          isLoading: false,
          isFetched: true,
        }));
      }
    },
    [client, enabled, keyStr],
  );

  useEffect(() => {
    const entry = client.getEntry(keyStr);
    if (!enabled) {
      setState({
        data: entry?.data as T | undefined,
        error: entry?.error ?? null,
        isLoading: false,
        isFetched: Boolean(entry?.settled),
      });
      return;
    }
    void run(false);
    return client.subscribe(keyStr, () => {
      void run(true);
    });
  }, [client, enabled, keyStr, run]);

  const refetch = useCallback(() => run(true), [run]);

  return useMemo(
    () => ({
      data: state.data,
      error: state.error,
      isLoading: state.isLoading,
      isFetched: state.isFetched,
      refetch,
    }),
    [state, refetch],
  );
}
