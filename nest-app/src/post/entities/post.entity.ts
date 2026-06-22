import { User } from "src/user/entities/user.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('post')
export class Post {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    userId: string;
    @Column()
    title!: string;

    @Column()
    content?: string;

    @ManyToOne(() => User, user => user.posts)
    user: User;

}