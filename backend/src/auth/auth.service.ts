import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { createHash, randomBytes } from 'node:crypto';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) {}

    async register(data: RegisterDto) {
        const passwordHash = await argon2.hash(data.password, {
            type: argon2.argon2id,
        });

        try {
            return await this.prisma.user.create({
                data: {
                    name: data.name,
                    email: data.email,
                    passwordHash,
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    createdAt: true,
                },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError && 
                error.code === 'P2002'
            ) {
                throw new ConflictException('Email is alredy registered');
            }

            throw error;
        }
    }

    async login(data: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: data.email,
            },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const passwordMatches = await argon2.verify(
            user.passwordHash,
            data.password,
        );

        if (!passwordMatches) {
            throw new UnauthorizedException('Invalid email or password');
        }

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        }
    }

    async createSession(userId: string) {
        const token = randomBytes(32).toString('hex');

        const  tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');
        
        const expiresAt = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
        );

        await this.prisma.session.create({
            data: {
                tokenHash,
                userId,
                expiresAt,
            },
        });

        return {
            token,
            expiresAt,
        };
    }

    async getUserFromSession(token: unknown) {
        if (
            typeof token !== 'string' ||
            !/^[a-f0-9]{64}$/.test(token)
        ) {
            throw new UnauthorizedException('Not authenticated');
        }

        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');

        const session = await this.prisma.session.findUnique({
            where: {
                tokenHash,
            },
            select: {
                expiresAt: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        createdAt: true,
                    },
                },
            },
        });
        
        if (!session || session.expiresAt.getTime() <= Date.now()) {
            throw new UnauthorizedException('Not authenticated');
        }

        return session.user;
    }

    async logout(token: unknown) {
        if (
            typeof token !== 'string' ||
            !/^[a-f0-9]{64}$/.test(token)
        ) {
            return;
        }

        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');
        
        await this.prisma.session.deleteMany({
            where: {
                tokenHash,
            },
        });
    }
}
