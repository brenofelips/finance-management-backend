import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Expense, ExpenseType } from '../../entities/expense.entity';
import { CategoriesService } from '../categories/categories.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { GetExpensesQueryDto } from './dto/get-expenses-query.dto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepository: Repository<Expense>,
    private readonly categoriesService: CategoriesService,
  ) {}

  async create(createExpenseDto: CreateExpenseDto, userId: string): Promise<Expense> {
    // Verificar se a categoria existe
    await this.categoriesService.findOne(createExpenseDto.categoryId);

    const expense = this.expenseRepository.create({
      ...createExpenseDto,
      userId,
    });

    return await this.expenseRepository.save(expense);
  }

  async findAll(userId: string, query: GetExpensesQueryDto): Promise<Expense[]> {
    const { startDate, endDate, categoryId, type } = query;

    const queryBuilder = this.expenseRepository
      .createQueryBuilder('expense')
      .leftJoinAndSelect('expense.category', 'category')
      .where('expense.userId = :userId', { userId });

    if (startDate) {
      queryBuilder.andWhere('expense.date >= :startDate', { startDate });
    }

    if (endDate) {
      queryBuilder.andWhere('expense.date <= :endDate', { endDate });
    }

    if (categoryId) {
      queryBuilder.andWhere('expense.categoryId = :categoryId', { categoryId });
    }

    if (type) {
      queryBuilder.andWhere('expense.type = :type', { type });
    }

    return await queryBuilder
      .orderBy('expense.date', 'DESC')
      .addOrderBy('expense.createdAt', 'DESC')
      .getMany();
  }

  async findOne(id: string, userId: string): Promise<Expense> {
    const expense = await this.expenseRepository.findOne({
      where: { id, userId },
      relations: ['category'],
    });

    if (!expense) {
      throw new NotFoundException('Gasto não encontrado');
    }

    return expense;
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto, userId: string): Promise<Expense> {
    const expense = await this.findOne(id, userId);

    // Verificar se a categoria existe (se estiver sendo alterada)
    if (updateExpenseDto.categoryId && updateExpenseDto.categoryId !== expense.categoryId) {
      await this.categoriesService.findOne(updateExpenseDto.categoryId);
    }

    Object.assign(expense, updateExpenseDto);
    return await this.expenseRepository.save(expense);
  }

  async remove(id: string, userId: string): Promise<void> {
    const expense = await this.findOne(id, userId);
    await this.expenseRepository.remove(expense);
  }

  async getMonthlyReport(userId: string, year: number, month: number): Promise<any> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const expenses = await this.expenseRepository.find({
      where: {
        userId,
        date: Between(startDate, endDate),
      },
      relations: ['category'],
    });

    const totalAmount = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

    const expensesByCategory = expenses.reduce((acc, expense) => {
      const categoryName = expense.category.name;
      if (!acc[categoryName]) {
        acc[categoryName] = {
          categoryId: expense.category.id,
          categoryName,
          color: expense.category.color,
          totalAmount: 0,
          count: 0,
        };
      }
      acc[categoryName].totalAmount += Number(expense.amount);
      acc[categoryName].count += 1;
      return acc;
    }, {});

    const categoryRanking = Object.values(expensesByCategory)
      .sort((a: any, b: any) => b.totalAmount - a.totalAmount);

    return {
      period: { year, month },
      totalAmount,
      totalExpenses: expenses.length,
      expensesByCategory: Object.values(expensesByCategory),
      categoryRanking,
      expenses,
    };
  }
}
