export class CreatePostDto {
  title!: string;
  content!: string;
  videoUrl!: string;
  authorId!: string;
}

//coloquei ! para o typscript parar de solicitar um constructor, pois o DTO é apenas um objeto 
// de transferência de dados e não precisa de métodos ou construtores.