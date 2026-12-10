import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  optionalStringQuery,
  parsePagination,
  requireSearchTerm,
} from '../common/validate.js';
import { MenusService } from './menus.service.js';
import { validateCreateMenu, validateUpdateMenu } from './menus.validation.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // 1) GET /v1/menus?shop=&maxPrice=&page=&limit=
  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const { pageNumber, limitNumber } = parsePagination(page, limit);

    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      // Number('') เป็น 0 จึงต้องกันค่าว่างไว้ก่อน
      maxPriceNumber =
        typeof maxPrice !== 'string' || maxPrice.trim() === ''
          ? NaN
          : Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException(
          'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
        );
      }
    }
    return this.menusService.findAll(
      optionalStringQuery(shop, 'shop'),
      maxPriceNumber,
      pageNumber,
      limitNumber,
    );
  }

  // 2) GET /v1/menus/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.menusService.search(requireSearchTerm(q)) };
  }

  // 3) GET /v1/menus/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  // 4) POST /v1/menus  -> 201
  @Post()
  create(@Body() body: unknown) {
    return this.menusService.create(validateCreateMenu(body));
  }

  // 5) PATCH /v1/menus/:id  -> 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.menusService.update(id, validateUpdateMenu(body));
  }

  // 6) DELETE /v1/menus/:id  -> 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
