/** A dictionary with the keys of another one, whatever its texts say. */
export type Dictionary<T> = { readonly [Key in keyof T]: T[Key] extends string ? string : Dictionary<T[Key]> }
