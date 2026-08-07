import {
    Injectable,
    CanActivate,
    ExecutionContext,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { REDIS_KEYS } from '../user/types/redis-keys.constant';

@Injectable()
export class RateLimiterGuard implements CanActivate {
    private readonly LIMIT = 5;
    private readonly WINDOW_SECONDS = 60;

    constructor(private readonly redisService: RedisService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const identifier = request.user?.id || request.ip;

        const currentWindow = Math.floor(Date.now() / (this.WINDOW_SECONDS * 1000));

        const key = REDIS_KEYS.RATE_LIMIT(identifier, currentWindow);

        // 1. Tăng số đếm một cách Nguyên Tử (Atomic) trong 1 dòng lệnh duy nhất
        const requestsCount = await this.redisService.incr(key);

        // 2. Nếu đây là request ĐẦU TIÊN trong khung giờ, mới cài đặt thời gian sống (TTL)
        if (requestsCount === 1) {
            await this.redisService.expire(key, this.WINDOW_SECONDS);
        }

        // 3. Kiểm tra nếu vượt quá giới hạn
        if (requestsCount > this.LIMIT) {
            // Quăng exception chuẩn HTTP 429 Too Many Requests
            throw new HttpException(
                {
                    statusCode: HttpStatus.TOO_MANY_REQUESTS,
                    message: `Bạn đã vượt quá giới hạn ${this.LIMIT} request/phút. Vui lòng thử lại sau!`,
                    error: 'Too Many Requests',
                },
                HttpStatus.TOO_MANY_REQUESTS,
            );
        }

        return true;
    }
}