/** Turns a share in tenths of a percent, as the view model gives it, into percent. */
export const PERMILLE_IN_PERCENT = 10

/** No-break space: the words of one share stay on one line. */
export const NO_BREAK_SPACE = ' '

/**
 * Stands where the caption of the header will be while the data load: invisible, and as wide as the real caption (a bit
 * narrower, never wider), so the controls beside it wrap onto the same rows as they will with the data. 97 spaces are
 * 303 px at the size of the caption, the real caption of the default period is 304.
 */
export const SKELETON_CAPTION = NO_BREAK_SPACE.repeat(97)

/** Stands between the two shares of a category; a long line breaks after it, never inside a share. */
export const SHARES_SEPARATOR = `${NO_BREAK_SPACE}· `
