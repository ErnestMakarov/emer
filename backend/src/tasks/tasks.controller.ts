import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { TasksService } from './tasks.service.js';
import { AuthGuard } from '../auth/auth.guard.js'

type AuthenticatedRequest = Request & {
  user: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  };
};

@Controller('')
@UseGuards(AuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get('projects/:projectId/tasks')
  getTasks(@Param('projectId') projectId: string, @Req() req: AuthenticatedRequest) {
    return this.tasksService.getTasks(projectId, req.user.id);
  }

  @Post('projects/:projectId/tasks')
  createTask(
    @Param('projectId') projectId: string,
    @Body() body: { title: string },
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.createTask(projectId, body.title, req.user.id);
  }

  @Patch('tasks/:id')
  updateTask(
    @Param('id') id: string,
    @Body() body: { status: 'todo' | 'inProgress' | 'done' },
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.updateTask(Number(id), body.status, req.user.id);
  }

  @Delete('tasks/:id')
  deleteTask(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.deleteTask(Number(id), req.user.id);
  }
}
