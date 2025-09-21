import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsHexColor, IsBoolean, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ 
    description: 'Nome da categoria',
    example: 'Alimentação',
    maxLength: 100
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ 
    description: 'Descrição da categoria',
    example: 'Gastos com comida e bebida',
    required: false
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ 
    description: 'Cor da categoria em formato hexadecimal',
    example: '#3B82F6',
    default: '#3B82F6'
  })
  @IsOptional()
  @IsHexColor()
  color?: string;

  @ApiProperty({ 
    description: 'Indica se a categoria está ativa',
    default: true
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
