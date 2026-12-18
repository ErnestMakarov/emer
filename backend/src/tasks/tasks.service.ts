
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

type TaskStatus = 'todo' | 'inProgress' | 'done';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async getTasks(projectId: string, userId: string) {
    return this.prisma.task.findMany({
      where: {
        projectId,
        project: {
          userId,
        },
      },
      orderBy: {
        id: 'desc'
      },
    });
  }

  async createTask(projectId: string, title: string, userId: string) {
    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        userId,
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return this.prisma.task.create({
      data: {
        title,
        projectId,
      },
    });
  }

  async updateTask(id: number, status: TaskStatus, userId: string) {
    const result = await this.prisma.task.updateMany({
      where: {
        id,
        project: {
          userId,
        },
      },
      data: {
        status,
      },
    });

    if (result.count === 0) {
      throw new NotFoundException('Task not found');
    }

    return { updated: true };
  }

  async deleteTask(id: number, userId: string) {
    const result = await this.prisma.task.deleteMany({
      where: {
        id,
        project: {
          userId,
        },
      },
    });

    if (result.count === 0) {
      throw new NotFoundException('Task not found');
    }

    return { deleted: true };
  }
}
