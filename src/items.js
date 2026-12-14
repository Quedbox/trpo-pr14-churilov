export function normalizeItem(item) {
  return { ...item, title: item.title || 'Без названия', status: item.status || (item.active ? 'done' : 'new'), priority: item.priority ?? 1 }
}
export function filterItems(items, selected) {
  return selected === 'all' ? items : items.filter(item => item.status === selected)
}
export function removeItem(items, id) {
  return items.filter(item => item.id !== id)
}
