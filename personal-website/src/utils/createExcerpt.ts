/**
 * Shortens rendered HTML to text that is safe to insert as HTML: tags and
 * code blocks are dropped, entities stay encoded.
 */
export const createExcerpt = (html: string, maxLength = 250) => {
    const text = html
        .replace(/<pre[\s>].*?<\/pre>/gs, ' ')
        .replace(/<\/?(?:p|h\d|li|ul|ol|blockquote|br|td|th)\b[^>]*>/g, ' ')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    if (text.length <= maxLength) return text
    return `${text.slice(0, maxLength + 1).replace(/\s*\S*$/, '')}…`
}
