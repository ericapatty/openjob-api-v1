import { randomUUID } from 'node:crypto';

export const generateId = (prefix) => `${prefix}-${randomUUID()}`;
