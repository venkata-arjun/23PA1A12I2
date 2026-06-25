const PRIORITY = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getPriorityNotifications(notifications = []) {
  return [...notifications]
    .sort((a, b) => {
      const priorityA = PRIORITY[a.Type] || 0;
      const priorityB = PRIORITY[b.Type] || 0;

      if (priorityA !== priorityB) {
        return priorityB - priorityA;
      }

      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    })
    .slice(0, 10);
}
