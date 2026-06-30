import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { AuthenticatedAccount } from "src/types/account.types";

export const CurrentUser = createParamDecorator(
    (data: keyof AuthenticatedAccount | undefined, ctx: ExecutionContext): AuthenticatedAccount | unknown => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user;
        if (data && user) {
            return user[data as keyof typeof user];
        }
        return user as AuthenticatedAccount;
    }
);