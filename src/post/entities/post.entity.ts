import { ApiProperty } from "@nestjs/swagger";
import { category } from "src/category/entities/category.entity";
import { Comment } from "src/comment/entities/comment.entity";
import { User } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Status } from "../types/status.enum";

@Entity('post')
export class Post {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty({ example: 'uuid-123', description: 'ID UUID' })
    id!: string;

    @Column({ name: 'userId', type: 'uuid' })
    @ApiProperty({ example: 'uuid' })
    userId!: string;

    @Column()
    @ApiProperty({ example: 'hehehe' })
    title!: string;

    // @Column({
    //     type: 'text',
    //     nullable: true,
    // })
    // slug?: string | null;

    @Column({
        type: 'text',
        nullable: true,
        default: null,
    })
    @ApiProperty({ example: 'hehe' })
    content?: string | null;

    @Column({
        type: 'enum',
        enum: Status,
        default: Status.DRAFT,
    })
    status!: Status;
    @Column({
        type: 'timestamptz',
        nullable: true,
        default: null,
    })
    @ApiProperty({ example: '2025-10-22T00:00:00Z' })
    publishedAt?: Date | null;

    @Index()
    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    @ApiProperty({ example: '2025-10-22T00:00:00Z' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    @ApiProperty({ example: '2025-10-22T00:00:00Z' })
    updatedAt!: Date;

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true })
    @ApiProperty({ example: '2025-10-22T00:00:00Z' })
    deletedAt?: Date | null;

    @ManyToOne(() => User, user => user.posts)
    user!: User;

    @OneToMany(() => Comment, comment => comment.post)
    comment!: Comment[];

    @ManyToOne(() => category, category => category.posts)
    category!: category;
}