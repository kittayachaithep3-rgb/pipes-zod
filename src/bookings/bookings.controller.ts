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
  checkDate,
  optionalEnumQuery,
  parsePagination,
  requireSearchTerm,
} from '../common/validate.js';
import { ROOMS } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import {
  validateCreateBooking,
  validateUpdateBooking,
} from './bookings.validation.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // 1) GET /v1/bookings?room=&date=&page=&limit=
  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const { pageNumber, limitNumber } = parsePagination(page, limit);
    return this.bookingsService.findAll(
      optionalEnumQuery(room, 'room', ROOMS),
      date === undefined ? undefined : checkDate(date, 'date'),
      pageNumber,
      limitNumber,
    );
  }

  // 2) GET /v1/bookings/search?q=   (ต้องอยู่ก่อน :id เสมอ)
  @Get('search')
  search(@Query('q') q?: string) {
    return { data: this.bookingsService.search(requireSearchTerm(q)) };
  }

  // 3) GET /v1/bookings/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  // 4) POST /v1/bookings  -> 201
  @Post()
  create(@Body() body: unknown) {
    return this.bookingsService.create(validateCreateBooking(body));
  }

  // 5) PATCH /v1/bookings/:id  -> 200
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return this.bookingsService.update(id, validateUpdateBooking(body));
  }

  // 6) DELETE /v1/bookings/:id  -> 204
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
