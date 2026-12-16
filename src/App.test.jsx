import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { it, expect, beforeEach } from 'vitest'
import App from './App'

beforeEach(() => localStorage.clear())

async function add(user, name) {
  await user.type(screen.getByLabelText('Tên công việc'), name)
  await user.click(screen.getByRole('button', { name: 'Thêm' }))
}

it('thêm việc mới và cập nhật bộ đếm', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Mua sữa')
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('hiện lỗi khi tên chỉ có khoảng trắng và không thêm', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, '   ')
  expect(screen.getByRole('alert')).toBeInTheDocument()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('hoàn thành, lọc và xóa việc', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Việc A')
  await add(user, 'Việc B')
  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.getByText('Việc A')).toBeInTheDocument()
  expect(screen.queryByText('Việc B')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Tất cả' }))
  await user.click(screen.getAllByRole('button', { name: 'Xóa' })[0])
  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
})

it('xóa tất cả việc đã xong bằng một nút', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Việc A')
  await add(user, 'Việc B')
  await user.click(screen.getByRole('checkbox', { name: 'Việc A' }))
  await user.click(screen.getByRole('button', { name: 'Xóa việc đã xong' }))
  expect(screen.queryByText('Việc A')).not.toBeInTheDocument()
  expect(screen.getByText('Việc B')).toBeInTheDocument()
})

it('hiện số ký tự đã nhập trên giới hạn 100', async () => {
  const user = userEvent.setup()
  render(<App />)
  expect(screen.getByText('0/100')).toBeInTheDocument()
  await user.type(screen.getByLabelText('Tên công việc'), 'abc')
  expect(screen.getByText('3/100')).toBeInTheDocument()
})
