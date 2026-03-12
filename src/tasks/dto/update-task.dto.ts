import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

// PartialType makes ALL fields from CreateTaskDto optional
// Perfect for PATCH requests where you only send what you want to change
export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
