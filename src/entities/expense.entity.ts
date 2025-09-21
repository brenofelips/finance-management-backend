import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Category } from './category.entity';

export enum ExpenseType {
  FIXED = 'fixed',
  VARIABLE = 'variable',
}

@Entity('expenses')
export class Expense {
  @ApiProperty({ description: 'ID único do gasto' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Descrição do gasto' })
  @Column({ type: 'varchar', length: 255 })
  description: string;

  @ApiProperty({ description: 'Valor do gasto' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @ApiProperty({ description: 'Data do gasto' })
  @Column({ type: 'date' })
  date: Date;

  @ApiProperty({ 
    description: 'Tipo do gasto',
    enum: ExpenseType,
    enumName: 'ExpenseType'
  })
  @Column({ 
    type: 'enum', 
    enum: ExpenseType,
    default: ExpenseType.VARIABLE 
  })
  type: ExpenseType;

  @ApiProperty({ description: 'Observações adicionais', required: false })
  @Column({ type: 'text', nullable: true })
  notes: string;

  @ApiProperty({ description: 'ID da categoria' })
  @Column({ type: 'uuid' })
  categoryId: string;

  @ApiProperty({ description: 'ID do usuário (vindo do Keycloak)' })
  @Column({ type: 'varchar', length: 255 })
  userId: string;

  @ApiProperty({ description: 'Data de criação' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Data da última atualização' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relacionamento com categoria
  @ManyToOne(() => Category, category => category.expenses)
  @JoinColumn({ name: 'categoryId' })
  category: Category;
}
