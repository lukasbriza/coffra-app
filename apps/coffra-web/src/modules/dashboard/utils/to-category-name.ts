import type { CategoryRef, OtherSlice } from '@lukasbriza/coffra-logic'

import type { DashboardTranslate } from '../types'

/**
 * Words the category a figure belongs to. A category of the user keeps its name; the markers of the view model get
 * theirs from the dictionary.
 *
 * @param category - a category, a row or a slice of the view model
 * @param t - translation function of the dashboard
 * @returns the name to show
 */
export const toCategoryName = (category: CategoryRef | OtherSlice, t: DashboardTranslate): string => {
  switch (category.kind) {
    case 'category': {
      return category.name
    }
    case 'uncategorized': {
      return t('category.uncategorized')
    }
    case 'other': {
      return t('category.otherCount', { count: category.count })
    }
  }
}
