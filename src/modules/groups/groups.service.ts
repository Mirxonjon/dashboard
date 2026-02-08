import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { FilterGroupDto } from './dto/filter-group.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class GroupsService {
    constructor(private readonly prisma: PrismaService) { }

    async create(createGroupDto: CreateGroupDto) {
        // Check if service exists
        const service = await this.prisma.service.findUnique({
            where: { id: createGroupDto.serviceId },
        });
        if (!service) {
            throw new NotFoundException(`Service with ID ${createGroupDto.serviceId} not found`);
        }

        return this.prisma.group.create({
            data: createGroupDto,
        });
    }

    async findAll(filter: FilterGroupDto) {
        const where: Prisma.GroupWhereInput = {};

        if (filter.name) {
            where.name = { contains: filter.name, mode: 'insensitive' };
        }
        if (filter.rmoName) {
            where.rmoName = filter.rmoName;
        }
        if (filter.rmoId) {
            where.rmoId = filter.rmoId;
        }
        if (filter.serviceId) {
            where.serviceId = filter.serviceId;
        }

        return this.prisma.group.findMany({
            where,
            include: {
                service: true,
            },
            orderBy: { id: 'desc' },
        });
    }

    async findOne(id: number) {
        const group = await this.prisma.group.findUnique({
            where: { id },
            include: {
                service: true,
            },
        });
        if (!group) {
            throw new NotFoundException(`Group with ID ${id} not found`);
        }
        return group;
    }

    async update(id: number, updateGroupDto: UpdateGroupDto) {
        await this.findOne(id); // Ensure exists

        if (updateGroupDto.serviceId) {
            const service = await this.prisma.service.findUnique({
                where: { id: updateGroupDto.serviceId },
            });
            if (!service) {
                throw new NotFoundException(`Service with ID ${updateGroupDto.serviceId} not found`);
            }
        }

        return this.prisma.group.update({
            where: { id },
            data: updateGroupDto,
        });
    }

    async remove(id: number) {
        await this.findOne(id); // Ensure exists
        return this.prisma.group.delete({
            where: { id },
        });
    }
}
