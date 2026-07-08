import { ApiProperty } from "@nestjs/swagger";
import { User } from "src/user/entities/user.entity";
import { CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('account-permission')
export class AccountPermission {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty({ example: 'uuid-123', description: 'ID UUID' })
    id!: string;


    // @ManyToOne(()=>User,user=>)

    @Index()
    @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
    updatedAt!: Date;
}