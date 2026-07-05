import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModule } from './post/post.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin', 
      password: 'password123', 
      database: 'blog_db', 
      autoLoadEntities: true, // Carrega automaticamente as entidades 
      synchronize: true, // Sincroniza as tabelas com o banco (apenas em desenvolvimento)
    }),
    PostsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
