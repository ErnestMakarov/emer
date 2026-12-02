import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response } from 'express';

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
            sameSite: 'lax',
            expires: session.expiresAt,
            path: '/',  
        });

        response.setHeader('Cache-Control', 'no-store');

        return user;
    }
}
