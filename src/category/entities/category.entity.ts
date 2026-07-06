import { ApiProperty } from "@nestjs/swagger";
import { Post } from "src/post/entities/post.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('category')
export class category {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty({ example: 'uuid-123', description: 'ID UUID' })
    id!: string;

    @Column({ type: 'text', nullable: false })
    @ApiProperty({ example: 'Category Name', description: 'Category Name' })
    name!: string;

    // @Column( { type: 'text', nullable: false })
    // @ApiProperty({ example: 'category-name', description: 'Category Slug' })
    // slug!: string;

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

    @OneToMany(() => Post, post => post.category)
    posts: Post[];
}