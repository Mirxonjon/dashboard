import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class FilterStatisticsDto {
    @ApiProperty({ description: 'Start date (YYYY-MM-DD)' })
    @IsDateString()
    startDate: string;

    @ApiProperty({ description: 'End date (YYYY-MM-DD)' })
    @IsDateString()
    endDate: string;

    @ApiPropertyOptional({ description: 'Service ID' })
    @IsInt()
    @Type(() => Number)
    @IsOptional()
    serviceId?: number;

    @ApiPropertyOptional({ description: 'Group ID' })
    @IsInt()
    @Type(() => Number)
    @IsOptional()
    groupId?: number;
}
