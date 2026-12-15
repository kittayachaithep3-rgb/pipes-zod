import {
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
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  type CreateMenuDto,
  type UpdateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
} from './schemas/menu.schema.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // 1) GET /v1/menus?shop=&maxPrice=&page=&limit=
  @Get()
  findAll(@Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto) {
    return this.menusService.findAll(
      query.shop,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  // 2) GET /v1/menus/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusDto) {
    return { data: this.menusService.search(query.q) };
  }

  // 3) GET /v1/menus/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  // 4) POST /v1/menus  -> 201
  @Post()
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
    return this.menusService.create(dto);
  }

  // 5) PATCH /v1/menus/:id  -> 200
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  // 6) DELETE /v1/menus/:id  -> 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}