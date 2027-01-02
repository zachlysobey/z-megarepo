import { formatDate } from './formatDate'

describe('formatDate', () => {
    it('keeps the day written in frontmatter in any time zone', () => {
        expect(formatDate(new Date('2018-07-14'))).toBe('July 14, 2018')
    })
})
