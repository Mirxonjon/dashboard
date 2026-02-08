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
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create-group.dto';
import { UpdateGroupDto } from './dto/update-group.dto';
import { FilterGroupDto } from './dto/filter-group.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Groups')
@Controller('groups')
export class GroupsController {
    constructor(private readonly groupsService: GroupsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new group' })
    @ApiResponse({ status: 201, description: 'The group has been successfully created.' })
    create(@Body() createGroupDto: CreateGroupDto) {
        return this.groupsService.create(createGroupDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all groups with filtering' })
    @ApiResponse({ status: 200, description: 'Return all groups including service.' })
    findAll(@Query() filter: FilterGroupDto) {
        return this.groupsService.findAll(filter);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a group by id' })
    @ApiResponse({ status: 200, description: 'Return the group including service.' })
    @ApiResponse({ status: 404, description: 'Group not found.' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.groupsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a group' })
    @ApiResponse({ status: 200, description: 'The group has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Group not found.' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateGroupDto: UpdateGroupDto,
    ) {
        return this.groupsService.update(id, updateGroupDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a group' })
    @ApiResponse({ status: 200, description: 'The group has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Group not found.' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.groupsService.remove(id);
    }
}
