import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { QueryTaskDto } from './dto/query-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// Apply JWT guard to ALL routes in this controller
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  // POST /tasks/
  @Post()
  create(@Body() createTaskDto: CreateTaskDto, @Request() req) {
    // req.user is populated by JwtStrategy.validate()
    return this.tasksService.create(createTaskDto, req.user.id);
  }

  // GET /tasks/  (supports ?status=pending&page=1&limit=10&sortBy=createdAt&order=DESC)
  @Get()
  findAll(@Query() query: QueryTaskDto, @Request() req) {
    return this.tasksService.findAll(query, req.user.id);
  }

  // GET /tasks/:id
  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    return this.tasksService.findOne(id, req.user.id);
  }

  // PATCH /tasks/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto, @Request() req) {
    return this.tasksService.update(id, updateTaskDto, req.user.id);
  }

  // DELETE /tasks/:id
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string, @Request() req) {
    return this.tasksService.remove(id, req.user.id);
  }
}
