
export const getDate = (date, dateWithoutTime) => {
    const sDate = new Date();
    if (!date) {
        date = new Date(sDate);
    }
    date = new Date(date);
    let DATE_OPTIONS = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    if (dateWithoutTime) {
        DATE_OPTIONS = { year: 'numeric', month: 'short', day: 'numeric' };
    }
    return date.toLocaleDateString('en-US', DATE_OPTIONS);
};