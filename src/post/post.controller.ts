import { Controller, Get, Post, Body, Put, Param, Delete, Query } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post() // Apenas Professores
  create(@Body() createPostDto: CreatePostDto) {
    return this.postsService.create(createPostDto);
  }

  @Get() // Alunos e Professores
  findAll() {
    return this.postsService.findAll();
  }

  @Get('search') // Busca por palavra-chave
  search(@Query('term') term: string) {
    return this.postsService.search(term);
  }

  @Get(':id') // Ver post específico
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Put(':id') // Editar (Professores)
  update(@Param('id') id: string, @Body() updateData: Partial<CreatePostDto>) {
    return this.postsService.update(id, updateData);
  }

  @Delete(':id') // Excluir (Professores)
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }
}