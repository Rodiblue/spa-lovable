


function utcDatetimeToLocalTime(utcDatetime: string): string {
    const dt = new Date(utcDatetime + 'Z');
    return dt.toLocaleTimeString();
}

function getIsoDateString(): string {
    const dt = new Date();
    return `${dt.getFullYear()}-${dt.getMonth().toString().padStart(2, '0')}-${dt.getDate().toString().padStart(2, '0')}`;
}


export { utcDatetimeToLocalTime, getIsoDateString };