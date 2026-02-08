import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';
import { FilterStatisticsDto } from './dto/filter-statistics.dto';

@ApiTags('Statistics')
@Controller('statistics')
export class StatisticsController {
    constructor(private readonly statisticsService: StatisticsService) { }

    @Get()
    @ApiOperation({ summary: 'Get aggregated statistics by Service or Group' })
    @ApiResponse({ status: 200, description: 'Statistics returned successfully.' })
    getStatistics(@Query() filter: FilterStatisticsDto) {
        return this.statisticsService.getStatistics(filter);
    }
}
