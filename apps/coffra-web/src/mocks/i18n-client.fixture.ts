const translateKey = (key: string) => key

/** Stands in for the client dictionary in a spec: a key gives itself, so the spec reads the key it asked for. */
export const useScopedI18n = () => translateKey
