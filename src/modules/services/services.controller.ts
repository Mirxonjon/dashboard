import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    ParseIntPipe,
} from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { FilterServiceDto } from './dto/filter-service.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
    constructor(private readonly servicesService: ServicesService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new service' })
    @ApiResponse({ status: 201, description: 'The service has been successfully created.' })
    create(@Body() createServiceDto: CreateServiceDto) {
        return this.servicesService.create(createServiceDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all services with filtering' })
    @ApiResponse({ status: 200, description: 'Return all services.' })
    findAll(@Query() filter: FilterServiceDto) {
        return this.servicesService.findAll(filter);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a service by id' })
    @ApiResponse({ status: 200, description: 'Return the service.' })
    @ApiResponse({ status: 404, description: 'Service not found.' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.servicesService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a service' })
    @ApiResponse({ status: 200, description: 'The service has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Service not found.' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateServiceDto: UpdateServiceDto,
    ) {
        return this.servicesService.update(id, updateServiceDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a service' })
    @ApiResponse({ status: 200, description: 'The service has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Service not found.' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.servicesService.remove(id);
    }
}
