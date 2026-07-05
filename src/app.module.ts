import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // Como o NestJS está rodando na sua máquina e o Docker também, usamos localhost
      port: 5432,
      username: 'admin', // Definido no seu docker-compose.yml
      password: 'password123', // Definido no seu docker-compose.yml
      database: 'blog_db', // Definido no seu docker-compose.yml
      autoLoadEntities: true, // Carrega automaticamente as entidades que criaremos
      synchronize: true, // Sincroniza as tabelas com o banco (use apenas em desenvolvimento)
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
