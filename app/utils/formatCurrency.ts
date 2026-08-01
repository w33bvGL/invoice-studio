export const formatCurrency = (val: number, currency?: string) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD' }).format(val)
}