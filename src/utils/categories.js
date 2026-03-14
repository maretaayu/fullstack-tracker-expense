export const CATEGORIES = [
  { id: 'food', label: 'Food & Drink', icon: '🍜' },
  { id: 'transport', label: 'Transport', icon: '🚗' },
  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
  { id: 'health', label: 'Health', icon: '💊' },
  { id: 'bills', label: 'Bills', icon: '📋' },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
  { id: 'education', label: 'Education', icon: '📚' },
  { id: 'salary', label: 'Salary', icon: '💰' },
  { id: 'freelance', label: 'Freelance', icon: '💻' },
  { id: 'investment', label: 'Investment', icon: '📈' },
  { id: 'gift', label: 'Gift', icon: '🎁' },
  { id: 'other', label: 'Other', icon: '📦' },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || { id, label: id, icon: '📦' };
