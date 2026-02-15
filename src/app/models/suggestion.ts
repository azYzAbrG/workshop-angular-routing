export class Suggestion {
  id!: number;
  title!: string;
  description!: string;
  category!: string;
  date!: Date;
  status!: string;     // acceptee | refusee | en_attente
  nbLikes!: number;
}
