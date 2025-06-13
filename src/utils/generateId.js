export function generateId() {
  const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  return id;
}
