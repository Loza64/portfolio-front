export const toFileName = (title: string) =>
  `${title
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')}.tsx`
