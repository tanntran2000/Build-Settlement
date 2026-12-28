export function deepFreeze<T>(value: T): T {
    if (value && typeof value === 'object') {
        Object.values(value).forEach(deepFreeze);
        Object.freeze(value);
    }
    return value;
}
export class CatalogError extends Error {
    constructor(public readonly ref: string, field: string, rule: string) {
        super(`${ref}.${field}: ${rule}`);
        this.name = 'CatalogError';
    }
}

// Only for bundled JSON checked by checkShippedData at build time.
export function shipped<T>(json: unknown): T { return json as T; }
