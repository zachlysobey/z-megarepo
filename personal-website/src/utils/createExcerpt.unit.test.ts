import { createExcerpt } from './createExcerpt'

describe('createExcerpt', () => {
    it('joins blocks with a space and keeps inline text together', () => {
        expect(
            createExcerpt('<h2>Title</h2>\n<p>Some <em>nice</em>, text</p>'),
        ).toBe('Title Some nice, text')
    })

    it('leaves out code blocks', () => {
        expect(
            createExcerpt('<p>a</p><pre class="x">let\n b</pre><p>c</p>'),
        ).toBe('a c')
    })

    it('keeps entities encoded', () => {
        expect(createExcerpt('<p>&lt;script&gt;</p>')).toBe('&lt;script&gt;')
    })

    it('cuts long text at the last whole word', () => {
        expect(createExcerpt('<p>one two three</p>', 9)).toBe('one two…')
    })

    it('keeps a word that ends exactly at the limit', () => {
        expect(createExcerpt('<p>one two three</p>', 7)).toBe('one two…')
    })
})
