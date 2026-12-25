import './styles.scss'

export type UpdateDateProps = {
    date: string | Date,
    label?: string,
}

function formatUpdateDate(date: string | Date): string {
    if (typeof date === 'string') {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim())
        if (match) {
            const [, year, month, day] = match
            const localDate = new Date(Number(year), Number(month) - 1, Number(day))
            return localDate.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
            })
        }
    }

    const parsed = typeof date === 'string' ? new Date(date) : date
    if (Number.isNaN(parsed.getTime())) return String(date)

    return parsed.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    })
}

export default function UpdateDate({ date, label }: UpdateDateProps) {
    const formattedDate = formatUpdateDate(date)

    return (
        <div className='update-date'>
            <span className='update-date-text'>
                {label ? `${label} ${formattedDate}` : formattedDate}
            </span>
        </div>
    )
}
