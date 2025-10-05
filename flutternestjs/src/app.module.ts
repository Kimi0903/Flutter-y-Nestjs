import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';

@Module({
imports: [
 TypeOrmModule.forRoot({
type: 'mysql',
host: 'localhost',
port: 3306,
username: 'root',
password: 'dmidecimo25',
database: 'kpm',
entities: [__dirname + '/**/*.entity{.ts,.js}'],
synchronize: true, // Avoid using in production
 }),
 UsersModule,
 AuthModule
 ],
 controllers: [AppController],
 providers: [AppService],
 })
export class AppModule {}
