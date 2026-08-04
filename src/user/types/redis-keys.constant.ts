export const REDIS_KEYS = {
    USER_PROFILE: (userId: string) => `user:${userId}:profile`,
};