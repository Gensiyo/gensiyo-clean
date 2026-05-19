type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;

export type PathKeys<T> = T extends object
  ? {
      [K in keyof T & string]:
        T[K] extends object
          ? Join<K, PathKeys<T[K]>> | K
          : K;
    }[keyof T & string]
  : never;

