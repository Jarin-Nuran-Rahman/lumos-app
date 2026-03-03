
export const getGreeting = (name: string): string => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return `Good morning, ${name}`;
  if (hour >= 12 && hour < 17) return `Good afternoon, ${name}`;
  if (hour >= 17 && hour < 21) return `Good evening, ${name}`;
  return `Good night, ${name}`;
};

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const isSameWeek = (timestamp1: number, timestamp2: number): boolean => {
  const date1 = new Date(timestamp1);
  const date2 = new Date(timestamp2);
  
  // Calculate start of week (Sunday)
  const getStartOfWeek = (d: Date) => {
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff)).setHours(0, 0, 0, 0);
  };

  return getStartOfWeek(date1) === getStartOfWeek(date2);
};
