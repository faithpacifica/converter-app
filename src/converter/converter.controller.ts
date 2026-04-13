import { Controller, Post, Body } from '@nestjs/common';
import { ConverterService } from './converter.service';

@Controller('convert')
export class ConverterController {
  constructor(private readonly converterService: ConverterService) {}

  @Post()
  convertData(@Body() body: any) {
    return this.converterService.convert(body);
  }
}
