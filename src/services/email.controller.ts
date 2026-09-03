import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { MailerService } from '@nestjs-modules/mailer';

@Controller()
export class EmailController {
    constructor(private readonly mailerService: MailerService) { }

    @EventPattern('user_registered')
    async handleUserRegistered(@Payload() data: { email: string; fullname: string }) {
        console.log(`[RabbitMQ] Nhận yêu cầu gửi email tới: ${data.email}`);

        try {
            await this.mailerService.sendMail({
                to: data.email,
                subject: 'Đăng ký tài khoản thành công',
                text: `Xin chào ${data.fullname},\n\nTài khoản của bạn đã được tạo thành công!`,
            });
            console.log(`[RabbitMQ] Đã gửi email thành công tới ${data.email}`);
        } catch (error) {
            console.error(`[RabbitMQ] Lỗi gửi email:`, error);
        }
    }
}