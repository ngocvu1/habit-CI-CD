import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import loginDto from 'src/auth/dto/login.dto';
import { AuthService } from 'src/auth/service/auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authSevice: AuthService) {
        super();
    }

    async validate(data: loginDto): Promise<any> {
        const user = await this.authSevice.loginUser(data);
        if (!user) {
            return {
                error: 'loivl',
            };
        }
        return 'user';
    }
}
