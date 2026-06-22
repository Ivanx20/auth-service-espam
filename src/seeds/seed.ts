import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { UserRole } from '../users/entities/user.entity';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  // La contraseña ya no está en el código: se lee del entorno
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminPassword) {
    throw new Error('Falta SEED_ADMIN_PASSWORD en las variables de entorno');
  }
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@example.com';

  const existing = await usersService.findByEmail(adminEmail);
  if (!existing) {
    await usersService.create({
      nombres: 'Admin',
      apellidos: 'Principal',
      dni: process.env.SEED_ADMIN_DNI ?? '9999999999',
      email: adminEmail,
      password: adminPassword,
      role: UserRole.OPERADOR,
    });
    console.log('Operador inicial creado');
  }
  await app.close();
}
bootstrap();