const formatter = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
})

export const formatDate = (date: Date) => formatter.format(date)
