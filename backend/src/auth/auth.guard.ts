import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import type { Request } from "express";
import { AuthService } from "./auth.service.js";

type AuthenticatedRequest = Request & {
    user?: {
        id: string;
        name: string;
        email: string;
        createdAt: Date;
    };
};

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly authService: AuthService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context 
            .switchToHttp()
            .getRequest<AuthenticatedRequest>();

        const cookies = request.cookies as
            | Record<string, unknown>
            | undefined;
        
        const user = await this.authService.getUserFromSession(
            cookies?.emer_session,
        );

        if (!user) {
            throw new UnauthorizedException('Unauthorized');
        }

        request.user = user;

        return true;
    }
}