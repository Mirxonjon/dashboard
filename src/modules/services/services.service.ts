import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { FilterServiceDto } from './dto/filter-service.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ServicesService {
    constructor(private readonly prisma: PrismaService) { }

    async create(createServiceDto: CreateServiceDto) {
        return this.prisma.service.create({
            data: createServiceDto,
        });
    }

    async findAll(filter: FilterServiceDto) {
        const where: Prisma.ServiceWhereInput = {};

        if (filter.name) {
            where.name = { contains: filter.name, mode: 'insensitive' };
        }
        if (filter.rmoName) {
            where.rmoName = filter.rmoName;
        }
        if (filter.rmoId) {
            where.rmoId = filter.rmoId;
        }

        return this.prisma.service.findMany({
            where,
            orderBy: { id: 'desc' },
        });
    }

    async findOne(id: number) {
        const service = await this.prisma.service.findUnique({
            where: { id },
        });
        if (!service) {
            throw new NotFoundException(`Service with ID ${id} not found`);
        }
        return service;
    }

    async update(id: number, updateServiceDto: UpdateServiceDto) {
        await this.findOne(id);
        return this.prisma.service.update({
            where: { id },
            data: updateServiceDto,
        });
    }

    async remove(id: number) {
        await this.findOne(id);
        return this.prisma.service.delete({
            where: { id },
        });
    }
}
