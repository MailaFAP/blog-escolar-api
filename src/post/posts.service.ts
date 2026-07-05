import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Post } from './entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private readonly repository: Repository<Post>,
  ) {}

  create(createPostDto: CreatePostDto) {
    const post = this.repository.create(createPostDto);
    return this.repository.save(post);
  }

  findAll() {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const post = await this.repository.findOneBy({ id });
    if (!post) throw new NotFoundException('Postagem não encontrada');
    return post;
  }

  async search(term: string) {
    return this.repository.find({
      where: [
        { title: Like(`%${term}%`) },
        { content: Like(`%${term}%`) },
      ],
    });
  }

  async update(id: string, updateData: Partial<CreatePostDto>) {
    await this.findOne(id); // Garante que o post existe
    await this.repository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: string) {
    const post = await this.findOne(id);
    return this.repository.remove(post);
  }
}