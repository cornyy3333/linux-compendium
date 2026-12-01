import result from './audit.json';

type LinkResult = { code?: number; final?: string; note?: string };
export const sourceAudit: Record<string, LinkResult> = result;
export const reviewDate = '27.11.2026';
