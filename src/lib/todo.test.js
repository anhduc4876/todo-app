import { describe, it, expect, beforeEach } from 'vitest'
import {
  createTask, toggleTask, removeTask, filterTasks, countRemaining, loadTasks, validateTitle, clearDone,
} from './todo'

const sample = () => [
  { id: 'a', title: 'A', done: false },
  { id: 'b', title: 'B', done: true },
]

describe('createTask', () => {
  it('từ chối tên rỗng', () => expect(() => createTask('')).toThrow())
  it('từ chối tên chỉ có khoảng trắng', () => expect(() => createTask('   ')).toThrow())
  it('chấp nhận tên 1 ký tự', () => expect(createTask('a').title).toBe('a'))
  it('chấp nhận tên đúng 100 ký tự', () => {
    expect(createTask('a'.repeat(100)).title).toHaveLength(100)
  })
  it('từ chối tên 101 ký tự', () => expect(() => createTask('a'.repeat(101))).toThrow())
  it('bỏ khoảng trắng hai đầu và tạo việc chưa xong', () => {
    const t = createTask('  Mua sữa  ')
    expect(t.title).toBe('Mua sữa')
    expect(t.done).toBe(false)
  })
})

describe('validateTitle', () => {
  it('trả mã lý do', () => {
    expect(validateTitle('')).toBe('empty')
    expect(validateTitle('a'.repeat(101))).toBe('too_long')
    expect(validateTitle('ok')).toBeNull()
  })
})

describe('toggleTask / removeTask', () => {
  it('đảo trạng thái đúng việc', () => {
    const r = toggleTask(sample(), 'a')
    expect(r[0].done).toBe(true)
    expect(r[1].done).toBe(true)
  })
  it('xóa đúng việc', () => expect(removeTask(sample(), 'a').map((t) => t.id)).toEqual(['b']))
  it('không đổi mảng gốc', () => {
    const s = sample()
    toggleTask(s, 'a')
    expect(s[0].done).toBe(false)
  })
})

describe('filterTasks / countRemaining', () => {
  it('lọc theo trạng thái', () => {
    expect(filterTasks(sample(), 'all')).toHaveLength(2)
    expect(filterTasks(sample(), 'active').map((t) => t.id)).toEqual(['a'])
    expect(filterTasks(sample(), 'done').map((t) => t.id)).toEqual(['b'])
  })
  it('đếm việc còn lại, kể cả danh sách rỗng', () => {
    expect(countRemaining([])).toBe(0)
    expect(countRemaining(sample())).toBe(1)
  })
})

describe('loadTasks', () => {
  beforeEach(() => localStorage.clear())
  it('trả [] khi chưa có dữ liệu', () => expect(loadTasks()).toEqual([]))
})

describe('clearDone', () => {
  it('chỉ giữ lại việc chưa xong', () => {
    expect(clearDone(sample()).map((t) => t.id)).toEqual(['a'])
  })
  it('trả danh sách rỗng khi không có việc nào', () => expect(clearDone([])).toEqual([]))
})
