
export const isHoliday = (date: Date) => {
  // Define holidays - this could be expanded to include specific holidays
  const holidays = [
    new Date(date.getFullYear(), 0, 1),   // New Year's Day
    new Date(date.getFullYear(), 7, 15),  // Independence Day
    new Date(date.getFullYear(), 11, 25), // Christmas Day
  ];
  
  return holidays.some(holiday => 
    holiday.getDate() === date.getDate() && 
    holiday.getMonth() === date.getMonth() && 
    holiday.getFullYear() === date.getFullYear()
  );
};
