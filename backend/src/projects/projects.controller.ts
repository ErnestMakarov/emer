import { Controller, Get, Post, Body, Param, NotFoundException, Delete, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ProjectsService } from './projects.service.js';
import { AuthGuard } from '../auth/auth.guard.js';

type AuthenticatedRequest = Request & {
  user: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  };
};

@Controller('projects')
@UseGuards(AuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  getProjects(@Req() req: AuthenticatedRequest) {
    return this.projectsService.getProjects(req.user.id);
  }

  @Get(':id')
  async getProjectById(@Param('id') id: string, @Req() req: AuthenticatedRequest,) {
    const project = await this.projectsService.getProjectById(id, req.user.id);

    if(!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  @Post()
  createProject(
    @Body() body: {
      name: string;
      description?: string;
    },
    @Req() req: AuthenticatedRequest,
  ) {
    return this.projectsService.createProject(body, req.user.id);
  }

  @Delete(':id')
  async deleteProject(@Param('id') id: string, @Req() req: AuthenticatedRequest,) {
    const result = await this.projectsService.deleteProject(id, req.user.id);

    if (result.count === 0) {
      throw new NotFoundException('Project not found');
    }

    return { deleted: true };
  }
}
