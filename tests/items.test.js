import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { normalizeItem, filterItems, removeItem } from '../src/items.js'
test('нет названия', () => assert.equal(normalizeItem({ id: 1 }).title, 'Без названия'))
test('фильтрация', () => assert.equal(filterItems([{status: 'new'}, {status: 'done'}], 'new').length, 1))
test('удаление', () => assert.deepEqual(removeItem([{id: 1}, {id: 2}], 1), [{id: 2}]))
