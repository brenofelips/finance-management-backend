import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsDateString, IsUUID, IsEnum } from 'class-validator';
import { ExpenseType } from '../../../entities/expense.entity';

export class GetExpensesQueryDto {
  @ApiProperty({ 
    description: 'Data inicial para filtro',
    example: '2024-01-01',
    required: false
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiProperty({ 
    description: 'Data final para filtro',
    example: '2024-01-31',
    required: false
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiProperty({ 
    description: 'ID da categoria para filtro',
    example: '123e4567-e89b-12d3-a456-426614174000',
    required: false
  })
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiProperty({ 
    description: 'Tipo do gasto para filtro',
    enum: ExpenseType,
    required: false
  })
  @IsOptional()
  @IsEnum(ExpenseType)
  type?: ExpenseType;
}
