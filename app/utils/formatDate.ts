export const formatDate = (d: string, locale = 'en-US') => {
    if (!d) return '—'
    return new Date(d + 'T00:00:00').toLocaleDateString(locale, {
        year: 'numeric', month: 'long', day: 'numeric'
    })
}