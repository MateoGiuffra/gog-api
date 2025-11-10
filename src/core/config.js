export const JWT_SECRET = process.env.JWT_SECRET || "algo";
export const COOKIE_MAX_AGE = Number(process.env.COOKIE_MAX_AGE) || 24 * 60 * 60 * 1000;
export const SECURE = process.env.NODE_ENV === 'production';