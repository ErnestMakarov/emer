import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    register(@Body() data: RegisterDto) {
        return this.authService.register(data);
    }

    @Post('login')
    @HttpCode(200)
    async login(
        @Body() data: LoginDto,
        @Res({ passthrough: true }) response: Response,
    ) {
        const user = await this.authService.login(data);

        const session = await this.authService.createSession(user.id);

        response.cookie('emer_session', session.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            expires: session.expiresAt,
            path: '/',  
        });

        response.setHeader('Cache-Control', 'no-store');

        return user;
    }

    @Get('me')
    getMe(
        @Req() request: Request,
        @Res({ passthrough: true }) response: Response,
    ) {
        response.setHeader('Cache-Control', 'no-store');

        const cookies = request.cookies as
            | Record<string, unknown>
            | undefined;

        return this.authService.getUserFromSession(
            cookies?.emer_session,
        );
    }

    @Post('logout')
    @HttpCode(200)
    async logout(
        @Req() request: Request,
        @Res({ passthrough: true }) response: Response,
    ) {
        response.setHeader('Cache-Control', 'no-store');

        const cookies = request.cookies as
            | Record<string, unknown>
            | undefined;

        await this.authService.logout(cookies?.emer_session);

        response.clearCookie('emer_session', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/',
        });

        return { loggedOut: true };
    }
}
