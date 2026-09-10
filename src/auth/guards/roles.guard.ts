import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../../decorators/roles.decorator';
import { Role } from '../../user/types/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // 1. Lấy danh sách Roles yêu cầu từ Decorator @Roles()
        const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // Nếu API không gắn @Roles() -> Cho phép truy cập bình thường
        if (!requiredRoles) {
            return true;
        }

        // 2. Lấy thông tin user từ Request (được giải mã từ JwtAuthGuard trước đó)
        const { user } = context.switchToHttp().getRequest();

        if (!user || !user.roles) {
            throw new ForbiddenException('Bạn không có quyền truy cập tài nguyên này');
        }

        // 3. Kiểm tra User có ít nhất 1 Role phù hợp không
        const hasRole = requiredRoles.some((role) => user.roles?.includes(role));

        if (!hasRole) {
            throw new ForbiddenException('Bạn không có đủ quyền (Role) để thực hiện thao tác này');
        }

        return true;
    }
}