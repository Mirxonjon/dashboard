import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class FilterServiceDto {
    @ApiPropertyOptional({ description: 'Filter by name (contains, case-insensitive)' })
    @IsString()
    @IsOptional()
    name?: string;

    @ApiPropertyOptional({ description: 'Filter by RMO name' })
    @IsString()
    @IsOptional()
    rmoName?: string;

    @ApiPropertyOptional({ description: 'Filter by RMO ID' })
    @IsInt()
    @Type(() => Number)
    @IsOptional()
    rmoId?: number;
}
