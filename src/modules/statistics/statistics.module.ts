import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [HttpModule, PrismaModule],
    controllers: [StatisticsController],
    providers: [StatisticsService],
})
export class StatisticsModule { }
