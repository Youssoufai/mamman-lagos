import { PAGE_SIZE } from './site'

export function paginate(items, rawPage, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const parsed = Number.parseInt(Array.isArray(rawPage) ? rawPage[0] : rawPage, 10)
  const page = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 1), totalPages) : 1
  return { page, totalPages, items: items.slice((page - 1) * size, page * size) }
}
