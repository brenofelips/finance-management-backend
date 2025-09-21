import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Finance Management API - Sistema de Gerenciamento de Gastos';
  }
}
