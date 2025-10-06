export const formatTimestamp_TodayYesterdayTime = (milliseconds: number): string => {
  // Convert the milliseconds to a Date object
  const date = new Date(milliseconds);
  const now = new Date();

  // Get today's and yesterday's dates at midnight
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);

  // Get the time portion as a string, e.g., "12:12 PM"
  const time = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  // Compare the dates to determine if it's "Today", "Yesterday", or a full date
  if (date >= today) {
    return `Today ${time}`;
  } else if (date >= yesterday) {
    return `Yesterday ${time}`;
  } else {
    // For other dates, format as "MM/DD/YYYY"
    const formattedDate = date.toLocaleDateString('en-US');
    return `${formattedDate} ${time}`;
  }
}