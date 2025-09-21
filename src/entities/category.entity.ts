import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Expense } from './expense.entity';

@Entity('categories')
export class Category {
  @ApiProperty({ description: 'ID único da categoria' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Nome da categoria' })
  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @ApiProperty({ description: 'Descrição da categoria', required: false })
  @Column({ type: 'text', nullable: true })
  description: string;

  @ApiProperty({ description: 'Cor da categoria para identificação visual' })
  @Column({ type: 'varchar', length: 7, default: '#3B82F6' })
  color: string;

  @ApiProperty({ description: 'Indica se a categoria está ativa' })
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @ApiProperty({ description: 'Data de criação' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Data da última atualização' })
  @UpdateDateColumn()
  updatedAt: Date;

  // Relacionamento com gastos
  @OneToMany(() => Expense, expense => expense.category)
  expenses: Expense[];
}
