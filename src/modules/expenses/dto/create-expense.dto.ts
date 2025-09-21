import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsDateString, IsOptional, IsEnum, IsUUID, IsPositive, MaxLength } from 'class-validator';
import { ExpenseType } from '../../../entities/expense.entity';

export class CreateExpenseDto {
  @ApiProperty({ 
    description: 'Descrição do gasto',
    example: 'Almoço no restaurante',
    maxLength: 255
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  description: string;

  @ApiProperty({ 
    description: 'Valor do gasto',
    example: 25.50,
    minimum: 0.01
  })
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiProperty({ 
    description: 'Data do gasto',
    example: '2024-01-15'
  })
  @IsDateString()
  date: string;

  @ApiProperty({ 
    description: 'Tipo do gasto',
    enum: ExpenseType,
    example: ExpenseType.VARIABLE,
    default: ExpenseType.VARIABLE
  })
  @IsOptional()
  @IsEnum(ExpenseType)
  type?: ExpenseType;

  @ApiProperty({ 
    description: 'Observações adicionais',
    example: 'Gasto com cliente',
    required: false
  })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ 
    description: 'ID da categoria',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  @IsUUID()
  categoryId: string;
}
