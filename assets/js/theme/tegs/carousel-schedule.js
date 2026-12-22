const TIME_ZONE = 'America/Toronto';

export function getTorontoDate(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(now);

    const year = parts.find(part => part.type === 'year').value;
    const month = parts.find(part => part.type === 'month').value;
    const day = parts.find(part => part.type === 'day').value;

    return `${year}-${month}-${day}`;
}

export function isValidScheduleDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00Z`);

    return !Number.isNaN(date.getTime())
        && date.toISOString().slice(0, 10) === value;
}

export function isSlideScheduled(
    startDate = '',
    endDate = '',
    today = getTorontoDate(),
) {
    const start = startDate.trim();
    const end = endDate.trim();

    if (
        (start && !isValidScheduleDate(start))
        || (end && !isValidScheduleDate(end))
        || (start && end && start > end)
    ) {
        return false;
    }

    return (!start || today >= start)
        && (!end || today <= end);
}