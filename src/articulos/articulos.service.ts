import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticuloDto } from './dto/create-articulo.dto';
import { UpdateArticuloDto } from './dto/update-articulo.dto';
import { Articulo } from './entities/articulo.entity';

@Injectable()
export class ArticulosService {
    private articulos: Articulo[] = [];
    private counter = 1;

    create(dto: CreateArticuloDto) {
        const nuevo: Articulo = {
        id: this.counter++,
        ...dto,
        };
        this.articulos.push(nuevo);
        return nuevo;
    }

    findAll() {
        return this.articulos;
    }

    findOne(id: number) {
        const articulo = this.articulos.find(a => a.id === id);
        if (!articulo) throw new NotFoundException('Artículo no encontrado');
        return articulo;
    }

    update(id: number, dto: UpdateArticuloDto) {
        const articulo = this.findOne(id);
        Object.assign(articulo, dto);
        return articulo;
    }
}
