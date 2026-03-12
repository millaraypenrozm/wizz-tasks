import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Define global validation pipe para validar automáticamente las solicitudes entrantes contra los DTOs definidos
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // No permite propiedades que no están definidas en el DTO
      forbidNonWhitelisted: true, // Lanza un error si se envían propiedades no definidas en el DTO
      transform: true,       // Transforma los payloads a los tipos definidos en los DTOs
    }),
  );

  // Habilita CORS para permitir solicitudes desde el frontend
  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Application running on port ${port}`);
}

bootstrap();
