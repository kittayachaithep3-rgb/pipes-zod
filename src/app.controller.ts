import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller({ path: 'books', version: '1' })
export class BooksController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
