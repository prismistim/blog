import type { Blog } from "../schemas/blog"

export const mockBlogs = [{
    id: 'mock-test-1',
    title: 'モックテスト',
    description: 'モックのテスト記事です。',
    content: 'test',
    isCW: false,
    isHidden: false,
    isPinned: false,
    tags: [{ name: 'test' }],
    createdAt: '2026-01-01 12:34:56',
    updatedAt: '2026-01-01 12:34:56',
    publishedAt: '2026-01-01 12:34:56',
    revisedAt: '2026-01-01 12:34:56'
}] satisfies ( Blog & { id: string })[]
