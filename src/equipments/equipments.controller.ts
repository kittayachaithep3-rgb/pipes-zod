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
import {
  optionalEnumQuery,
  parsePagination,
  requireSearchTerm,
} from '../common/validate.js';
import { EquipmentsService } from './equipments.service.js';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data.js';
import {
  validateCreateEquipment,
  validateUpdateEquipment,
} from './equipments.validation.js';

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  // 1) GET /v1/equipments?type=&status=&page=&limit=
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const { pageNumber, limitNumber } = parsePagination(page, limit);
    return this.equipmentsService.findAll(
      optionalEnumQuery(type, 'type', EQUIPMENT_TYPES),
      optionalEnumQuery(status, 'status', EQUIPMENT_STATUSES),
      pageNumber,
      limitNumber,
    );
  }

  // 2) GET /v1/equipments/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.equipmentsService.search(requireSearchTerm(q)) };
  }

  // 3) GET /v1/equipments/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  // 4) POST /v1/equipments  -> 201
  @Post()
  create(@Body() body: unknown) {
    return this.equipmentsService.create(validateCreateEquipment(body));
  }

  // 5) PATCH /v1/equipments/:id  -> 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.equipmentsService.update(id, validateUpdateEquipment(body));
  }

  // 6) DELETE /v1/equipments/:id  -> 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
