// export const TimeConvert = (timeget) => {
//     // This function will give us Time e.g 10:15:30
//     const dateStr = timeget;
//     const date = new Date(dateStr);
//     const hours = date.getHours();
//     const minutes = date.getMinutes();
//     const seconds = date.getSeconds();
//     const timeStr = `${hours}:${minutes}`
//     // const timeStr = `${hours}:${minutes}:${seconds}`
//     return timeStr;
// }

export const TimeConvert = (dateTimeString) => {
    const date = new Date(dateTimeString);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const meridian = hours >= 12 ? 'PM' : 'AM';
  
    // Convert hours from 24-hour to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // If hours is 0, set it to 12
  
    return `${hours}:${minutes} ${meridian}`;
  };