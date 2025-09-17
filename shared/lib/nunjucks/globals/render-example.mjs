import { components } from '@nhsuk/frontend-lib'
import filters from 'nunjucks/src/filters.js'

/**
 * Render Nunjucks component with unique attributes
 *
 * @param {string} component - Component directory name
 * @param {MacroExample} example - Nunjucks macro example
 * @param {string | number} [suffix] - Unique suffix to append to attribute values (optional)
 */
export function renderExample(component, example, suffix) {
  let html = components.render(component, example)

  if (suffix) {
    html = html

      // Append unique ID to attribute value
      .replace(
        / (id|for|name)="([^"]*)"/g,
        (match, name, value) => ` ${name}="${uniqueValue(value, suffix)}"`
      )

      // Append unique ID to attribute value(s)
      .replace(
        / (aria-controls|aria-describedby|aria-labelledby)="([^"]*)"/g,
        (match, name, values) => ` ${name}="${uniqueValues(values, suffix)}"`
      )
  }

  return filters.safe(html)
}

/**
 * Make value unique
 *
 * @param {string} value - Attribute value
 * @param {string | number} suffix - Unique suffix to append to attribute value
 */
export function uniqueValue(value, suffix) {
  return `${value}-${suffix}`
}

/**
 * Make space-separated values unique
 *
 * @param {string} values - Attribute values, space-separated
 * @param {string | number} suffix - Unique suffix to append to attribute values
 */
export function uniqueValues(values, suffix) {
  return values
    .split(' ')
    .map((value) => uniqueValue(value, suffix))
    .join(' ')
}

/**
 * @import { MacroExample } from '@nhsuk/frontend-lib/components.mjs'
 */
