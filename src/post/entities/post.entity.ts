import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('posts') // Define o nome da tabela no PostgreSQL
export class Post {
  @PrimaryGeneratedColumn('uuid') // Gera um ID único e seguro (ex: a1b2c3...)
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'varchar', length: 255 })
  videoUrl!: string; // Campo para o link do vídeo

  @Column()
  authorId!: string; // ID do professor que criou o post

  @CreateDateColumn()
  createdAt!: Date; // Preenchido automaticamente na criação

  @UpdateDateColumn()
  updatedAt!: Date; // Atualizado automaticamente na edição
}