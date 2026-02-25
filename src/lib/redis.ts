import Redis from "ioredis";

let redisClient: Redis | null = null;

export function getRedis() {
    if (!process.env.REDIS_URL) {
        return null;
    }

    if (!redisClient) {
        redisClient = new Redis(process.env.REDIS_URL, {
            lazyConnect: true,
            maxRetriesPerRequest: 2,
            enableReadyCheck: true,
        });
    }

    return redisClient;
}

export async function otpRateLimit(email: string) {
    const redis = getRedis();
    if (!redis) {
        return { allowed: true, remaining: 5 };
    }

    const key = `otp:rate:${email.toLowerCase()}`;
    await redis.connect().catch(() => null);

    const value = await redis.incr(key);
    if (value === 1) {
        await redis.expire(key, 60 * 60);
    }

    return {
        allowed: value <= 5,
        remaining: Math.max(0, 5 - value),
    };
}
