const toDate = (text: string) => {
  const [year, month, day] = text.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const daysSinceText = (dateApplied: string) => {
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const days = Math.round(
    (todayMidnight.getTime() - toDate(dateApplied).getTime()) / (1000 * 60 * 60 * 24)
  );

  if (days <= 0) {
    return "Applied today";
  }
  if (days === 1) {
    return "Applied 1 day ago";
  }
  return `Applied ${days} days ago`;
};
