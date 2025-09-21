import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard, Resource, Roles } from 'nest-keycloak-connect';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { GetExpensesQueryDto } from './dto/get-expenses-query.dto';
import { Expense } from '../../entities/expense.entity';

@ApiTags('Expenses')
@ApiBearerAuth()
@Controller('expenses')
@UseGuards(AuthGuard)
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Criar um novo gasto' })
  @ApiResponse({ status: 201, description: 'Gasto criado com sucesso', type: Expense })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Categoria não encontrada' })
  create(@Body() createExpenseDto: CreateExpenseDto, @Request() req: any) {
    const userId = req.user.sub; // ID do usuário vindo do Keycloak
    return this.expensesService.create(createExpenseDto, userId);
  }

  @Get()
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Listar gastos do usuário' })
  @ApiResponse({ status: 200, description: 'Lista de gastos', type: [Expense] })
  @ApiQuery({ name: 'startDate', required: false, type: Date, description: 'Data inicial para filtro' })
  @ApiQuery({ name: 'endDate', required: false, type: Date, description: 'Data final para filtro' })
  @ApiQuery({ name: 'categoryId', required: false, type: String, description: 'ID da categoria para filtro' })
  @ApiQuery({ name: 'type', required: false, enum: ['fixed', 'variable'], description: 'Tipo do gasto' })
  findAll(@Request() req: any, @Query() query: GetExpensesQueryDto) {
    const userId = req.user.sub;
    return this.expensesService.findAll(userId, query);
  }

  @Get('report/monthly')
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Obter relatório mensal de gastos' })
  @ApiQuery({ name: 'year', required: true, type: Number, description: 'Ano do relatório' })
  @ApiQuery({ name: 'month', required: true, type: Number, description: 'Mês do relatório (1-12)' })
  @ApiResponse({ status: 200, description: 'Relatório mensal gerado com sucesso' })
  getMonthlyReport(
    @Request() req: any,
    @Query('year') year: number,
    @Query('month') month: number,
  ) {
    const userId = req.user.sub;
    return this.expensesService.getMonthlyReport(userId, year, month);
  }

  @Get(':id')
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Buscar gasto por ID' })
  @ApiResponse({ status: 200, description: 'Gasto encontrado', type: Expense })
  @ApiResponse({ status: 404, description: 'Gasto não encontrado' })
  findOne(@Param('id') id: string, @Request() req: any) {
    const userId = req.user.sub;
    return this.expensesService.findOne(id, userId);
  }

  @Patch(':id')
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Atualizar gasto' })
  @ApiResponse({ status: 200, description: 'Gasto atualizado com sucesso', type: Expense })
  @ApiResponse({ status: 404, description: 'Gasto não encontrado' })
  update(@Param('id') id: string, @Body() updateExpenseDto: UpdateExpenseDto, @Request() req: any) {
    const userId = req.user.sub;
    return this.expensesService.update(id, updateExpenseDto, userId);
  }

  @Delete(':id')
  @Roles('user', 'admin')
  @ApiOperation({ summary: 'Excluir gasto' })
  @ApiResponse({ status: 200, description: 'Gasto excluído com sucesso' })
  @ApiResponse({ status: 404, description: 'Gasto não encontrado' })
  remove(@Param('id') id: string, @Request() req: any) {
    const userId = req.user.sub;
    return this.expensesService.remove(id, userId);
  }
}
