import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateServiceDto {
    @ApiProperty({ description: 'The name of the service' })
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
}
