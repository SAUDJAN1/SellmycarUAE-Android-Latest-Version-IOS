export const DateConvert = (datetime) => {
    // Create an array of short month names
    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    // Split the datetime string to get the date part
    const datePart = datetime.split('T')[0];

    // Parse the date part
    const date = new Date(datePart);
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear().toString().slice(-2); // Get the last two digits of the year

    // Format the date string as "DD Mon YY"
    const formattedDate = `${day} ${month} ${year}`;
    return formattedDate;
}
