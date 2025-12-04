import { Controller, Get, Post, Body, Param, ParseIntPipe, Put } from '@nestjs/common';
import { ArticulosService } from './articulos.service';
import { CreateArticuloDto } from './dto/create-articulo.dto';
import { UpdateArticuloDto } from './dto/update-articulo.dto';

@Controller('articulos')
export class ArticulosController {
    constructor(private readonly articulosService: ArticulosService) {}

    @Post()
    create(@Body() createArticuloDto: CreateArticuloDto) {
        return this.articulosService.create(createArticuloDto);
    }

    @Get()
    findAll() {
        return this.articulosService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.articulosService.findOne(id);
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateArticuloDto: UpdateArticuloDto,
    ) {
        return this.articulosService.update(id, updateArticuloDto);
  }
}
