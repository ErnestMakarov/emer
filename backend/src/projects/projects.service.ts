import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  getProjects(userId: string) {
    return this.prisma.project.findMany({
      where: { userId },
    });
  }

  getProjectById(id: string, userId: string) {
    return this.prisma.project.findFirst({
      where: {
        id,
        userId,
      },
    });
  }
 
  createProject(project: {
    name: string;
    description?: string;
  },
  userId: string,
  ) {
    return this.prisma.project.create({
      data: {
        name: project.name,
        description: project.description ?? '',
        userId,
      },
    });
  }

  deleteProject(id: string, userId: string) {
    return this.prisma.project.deleteMany({
      where: {
        id,
        userId,
      },
    });
    }
}