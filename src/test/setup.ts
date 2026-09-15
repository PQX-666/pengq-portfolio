import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// vitest 默认不注入全局 API，testing-library 的自动清理不会被注册。
// 不手动清理的话，上一个用例的 DOM 会残留到下一个，findByText 会因匹配到多个元素而失败。
afterEach(() => {
  cleanup()
})
