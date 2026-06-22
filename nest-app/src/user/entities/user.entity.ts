import { Post } from "src/post/entities/post.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('user')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    fullname: string;

    @Column()
    age: number;

    @Column()
    username: string;

    @Column()
    password: string;

    @OneToMany(() => Post, post => post.user)
    posts: Post[];


}