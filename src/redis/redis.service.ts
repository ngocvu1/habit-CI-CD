import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private pubClient!: Redis;
    private subClient!: Redis;

    constructor(private readonly configService: ConfigService) { }

    onModuleInit() {
        const redisUrl =
            this.configService.get<string>('REDIS_URL') || 'redis://localhost:6379';

        this.pubClient = new Redis(redisUrl, {
            retryStrategy: (times) => {
                return Math.min(times * 50, 2000);
            },
        });

        this.subClient = new Redis(redisUrl, {
            retryStrategy: (times) => {
                return Math.min(times * 50, 2000);
            },
            enableReadyCheck: false, // Disable ready check for subscriber client
            // Subscriber clients can't use non-subscriber commands like INFO
        });

        this.pubClient.on('error', (err) => {
            console.error('Redis Pub Client Error:', err);
        });

        this.subClient.on('error', (err) => {
            console.error('Redis Sub Client Error:', err);
        });
    }

    onModuleDestroy() {
        this.pubClient?.disconnect();
        this.subClient?.disconnect();
    }

    getPubClient(): Redis {
        return this.pubClient;
    }

    getSubClient(): Redis {
        return this.subClient;
    }

    async publish(channel: string, message: string): Promise<number> {
        return this.pubClient.publish(channel, message);
    }

    async subscribe(
        channel: string,
        callback: (message: string) => void,
    ): Promise<void> {
        if (!this.subClient) {
            throw new Error(
                'Redis subClient is not initialized. Make sure RedisService.onModuleInit() has been called.',
            );
        }
        await this.subClient.subscribe(channel);
        this.subClient.on('message', (ch, msg) => {
            if (ch === channel) {
                callback(msg);
            }
        });
    }

    async unsubscribe(channel: string): Promise<void> {
        await this.subClient.unsubscribe(channel);
    }

    // Cache methods
    async set(key: string, value: string, ttl?: number): Promise<void> {
        if (ttl) {
            await this.pubClient.setex(key, ttl, value);
        } else {
            await this.pubClient.set(key, value);
        }
    }

    /**
    * Tăng giá trị của một key lên 1 unit (Atomic Increment)
    * Nếu key chưa tồn tại, Redis sẽ tự khởi tạo key đó = 0 rồi tăng lên 1.
    * @param key Tên key trong Redis
    * @returns Số đếm sau khi đã tăng (Number)
    */
    async incr(key: string): Promise<number> {
        return await this.pubClient.incr(key);
    }

    /**
  * Đặt thời gian hết hạn (TTL) cho một key đã tồn tại
  * @param key Tên key trong Redis
  * @param seconds Thời gian sống tính bằng Giây
  * @returns 1 nếu cài đặt thành công, 0 nếu key không tồn tại
  */
    async expire(key: string, seconds: number): Promise<number> {
        return await this.pubClient.expire(key, seconds);
    }
    async get(key: string): Promise<string | null> {
        return this.pubClient.get(key);
    }

    async del(key: string): Promise<number> {
        return this.pubClient.del(key);
    }

    async exists(key: string): Promise<number> {
        return this.pubClient.exists(key);
    }
    async delByPattern(pattern: string): Promise<void> {
        const stream = this.pubClient.scanStream({
            match: pattern,
            count: 100,
        });

        stream.on('data', (keys: string[]) => {
            if (keys.length) {
                const pipeline = this.pubClient.pipeline();
                keys.forEach((key) => pipeline.del(key));
                pipeline.exec();
            }
        });
    }

    // Online status
    async setOnlineStatus(accountId: string, ttl = 300): Promise<void> {
        await this.set(`online:${accountId}`, '1', ttl);
    }

    async getOnlineStatus(accountId: string): Promise<boolean> {
        const result = await this.exists(`online:${accountId}`);
        return result === 1;
    }

    async setOfflineStatus(accountId: string): Promise<void> {
        await this.del(`online:${accountId}`);
    }

    // Typing indicators
    async setTyping(
        conversationId: string,
        accountId: string,
        ttl = 5,
    ): Promise<void> {
        await this.set(`typing:${conversationId}:${accountId}`, '1', ttl);
    }

    async getTypingUsers(conversationId: string): Promise<string[]> {
        const keys = await this.pubClient.keys(`typing:${conversationId}:*`);
        const accountIds: string[] = [];
        for (const key of keys) {
            const parts = key.split(':');
            if (parts.length === 3) {
                accountIds.push(parts[2]);
            }
        }
        return accountIds;
    }

    async clearTyping(conversationId: string, accountId: string): Promise<void> {
        await this.del(`typing:${conversationId}:${accountId}`);
    }

    /**
     * Delete cache keys matching a pattern
     * Note: Uses SCAN for better performance with large datasets
     */
    async deleteByPattern(pattern: string): Promise<number> {
        let cursor = '0';
        let deletedCount = 0;
        const batchSize = 100;

        do {
            const [nextCursor, keys] = await this.pubClient.scan(
                cursor,
                'MATCH',
                pattern,
                'COUNT',
                batchSize,
            );
            cursor = nextCursor;

            if (keys.length > 0) {
                const deleted = await this.pubClient.del(...keys);
                deletedCount += deleted;
            }
        } while (cursor !== '0');

        return deletedCount;
    }

    /**
     * Invalidate conversation cache for a specific conversation and all participants
     */
    async invalidateConversationCache(
        conversationId: string,
        accountIds?: string[],
    ): Promise<void> {
        if (accountIds && accountIds.length > 0) {
            // Delete cache for specific accounts
            const keys = accountIds.map(
                (accountId) => `conversation:${conversationId}:${accountId}`,
            );
            if (keys.length > 0) {
                await this.pubClient.del(...keys);
            }
        } else {
            // Delete all cache entries for this conversation
            const pattern = `conversation:${conversationId}:*`;
            await this.deleteByPattern(pattern);
        }
    }
}
