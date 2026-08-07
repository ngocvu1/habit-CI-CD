export const REDIS_KEYS = {
    USER_PROFILE: (userId: string) => `user:${userId}:profile`,
    RATE_LIMIT: (identifier: string, minuteWindow: number) => `ratelimit:${identifier}:${minuteWindow}`,
};
