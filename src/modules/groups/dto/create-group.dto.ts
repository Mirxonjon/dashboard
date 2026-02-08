import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateGroupDto {
    @ApiProperty({ description: 'The name of the group' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiPropertyOptional({ description: 'The RMO name' })
    @IsString()
    @IsOptional()
    rmoName?: string;

    @ApiPropertyOptional({ description: 'The RMO ID' })
    @IsInt()
    @IsOptional()
    rmoId?: number;

    @ApiProperty({ description: 'The ID of the service this group belongs to' })
    @IsInt()
    @IsNotEmpty()
    serviceId: number;
}
