import { ApiProperty } from "@nestjs/swagger";
import { Comment } from "src/comment/entities/comment.entity";
import { Post } from "src/post/entities/post.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Role } from "../types/role.enum";

@Entity('user')
export class User {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty({ example: 'uuid-123', description: 'ID UUID' })
    id!: string;

    @Column({ nullable: true })
    email!: string;

    @Column()
    fullname!: string;

    @Column()
    age!: number;

    @Column()
    username!: string;

    @Column()
    password!: string;

    @Column({
        type: 'enum',
        enum: Role,
        default: Role.USER,
    })
    roles!: Role

    @Index()
    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt!: Date;

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
    deletedAt?: Date | null;

    @OneToMany(() => Post, post => post.user)
    posts!: Post[];

    @OneToMany(() => Comment, comment => comment.user)
    comment!: Comment[];

}