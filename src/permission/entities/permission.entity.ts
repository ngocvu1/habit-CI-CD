import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('permission')
export class Permission {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Index({ unique: true })
    @Column({ name: 'key', type: 'varchar', length: 128 })
    key!: string; 

    @Column({ name: 'name', type: 'varchar', length: 255 })
    name!: string;

    @Column({ name: 'description', type: 'text', nullable: true })
    description?: string | null;

    @Column({ name: 'sort_order', type: 'integer', default: 0 })
    sortOrder!: number;

    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt!: Date;

    // @OneToMany(() => RolePermission, (rp) => rp.permission)
    // rolePermissions?: RolePermission[];
}