import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { QueryTaskDto } from './dto/query-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const task = this.tasksRepository.create({
      ...createTaskDto,
      userId,
    });
    return this.tasksRepository.save(task);
  }

  async findAll(query: QueryTaskDto, userId: string) {
    const { status, priority, page = 1, limit = 10, sortBy = 'createdAt', order = 'DESC' } = query;

    const qb = this.tasksRepository.createQueryBuilder('task');

    // Only return tasks that belong to the authenticated user
    qb.where('task.userId = :userId', { userId });

    // Optional filters
    if (status) {
      qb.andWhere('task.status = :status', { status });
    }
    if (priority) {
      qb.andWhere('task.priority = :priority', { priority });
    }

    // Whitelist allowed sort columns to prevent SQL injection
    const allowedSortFields = ['createdAt', 'updatedAt', 'title', 'dueDate', 'priority', 'status'];
    const safeSortBy = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';

    // Sorting
    qb.orderBy(`task.${safeSortBy}`, order);

    // Pagination
    qb.skip((page - 1) * limit).take(limit);

    const [tasks, total] = await qb.getManyAndCount();

    return {
      data: tasks,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id } });

    if (!task) {
      throw new NotFoundException(`Task with id "${id}" not found`);
    }

    // Ensure users can only access their own tasks
    if (task.userId !== userId) {
      throw new ForbiddenException('You do not have access to this task');
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string): Promise<Task> {
    const task = await this.findOne(id, userId);

    // Merge new values into the existing task object
    Object.assign(task, updateTaskDto);

    return this.tasksRepository.save(task);
  }

  async remove(id: string, userId: string): Promise<{ message: string }> {
    const task = await this.findOne(id, userId);
    await this.tasksRepository.remove(task);
    return { message: `Task "${task.title}" deleted successfully` };
  }
}
