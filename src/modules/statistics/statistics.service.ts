import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { FilterStatisticsDto } from './dto/filter-statistics.dto';
import { lastValueFrom } from 'rxjs';

interface ApiStatItem {
    strname: string;
    nup_failcallcount: number;
    nexternalcallcount: number;
    nfailedexternalcallcount: number;
    nsumdistributeincomingcallcount: number;
    ndistributecallcount: number;
    nmissedcc_count: number;
    ncreatedautocallbackcount: number;
    nservedcallbackcount: number;
    [key: string]: any;
}

@Injectable()
export class StatisticsService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) { }

    private getApiUrl(isDaily: boolean): string {
        const key = isDaily ? 'STAT_API_DAY' : 'STAT_API_HOUR';
        const url = this.configService.get<string>(key) || process.env[key];
        if (!url) {
            throw new Error(`Configuration for ${key} is missing`);
        }
        return url;
    }

    // Helper to fetch data from API
    private async fetchStatsFromApi(startDate: string, endDate: string): Promise<ApiStatItem[]> {
        const url = this.getApiUrl(true); // Defaulting to DAILY API as per requirements implies aggregation over time
        try {
            const response = await lastValueFrom(
                this.httpService.get(url, {
                    params: {
                        startDate,
                        endDate,
                    },
                }),
            );
            return response.data;
        } catch (error) {
            console.error('Error fetching statistics from API:', error.message);
            throw new BadRequestException('Failed to fetch statistics from external API');
        }
    }

    // Helper to init zero stats
    private getZeroStats() {
        return {
            nup_failcallcount: 0,
            nexternalcallcount: 0,
            nfailedexternalcallcount: 0,
            nsumdistributeincomingcallcount: 0,
            ndistributecallcount: 0,
            nmissedcc_count: 0,
            ncreatedautocallbackcount: 0,
            nservedcallbackcount: 0,
        };
    }

    // Helper to aggregate stats
    private aggregateStats(accumulator: any, current: ApiStatItem) {
        accumulator.nup_failcallcount += current.nup_failcallcount || 0;
        accumulator.nexternalcallcount += current.nexternalcallcount || 0;
        accumulator.nfailedexternalcallcount += current.nfailedexternalcallcount || 0;
        accumulator.nsumdistributeincomingcallcount += current.nsumdistributeincomingcallcount || 0;
        accumulator.ndistributecallcount += current.ndistributecallcount || 0;
        accumulator.nmissedcc_count += current.nmissedcc_count || 0;
        accumulator.ncreatedautocallbackcount += current.ncreatedautocallbackcount || 0;
        accumulator.nservedcallbackcount += current.nservedcallbackcount || 0;
    }

    async getStatistics(filter: FilterStatisticsDto) {
        const { startDate, endDate, serviceId, groupId } = filter;

        if (!startDate || !endDate) {
            throw new BadRequestException('startDate and endDate are required');
        }

        // Fetch raw data from API
        const apiData = await this.fetchStatsFromApi(startDate, endDate);

        if (serviceId) {
            return this.getServiceStatistics(serviceId, apiData);
        }

        if (groupId) {
            return this.getGroupStatistics(groupId, apiData);
        }

        throw new BadRequestException('Either serviceId or groupId must be provided');
    }

    private async getServiceStatistics(serviceId: number, apiData: ApiStatItem[]) {
        const service = await this.prisma.service.findUnique({
            where: { id: serviceId },
            include: {
                groups: true,
            },
        });

        if (!service) {
            throw new NotFoundException(`Service with ID ${serviceId} not found`);
        }

        const serviceTotalStats = this.getZeroStats();
        const groupsWithStats = service.groups.map((group) => {
            const groupStats = this.getZeroStats();

            // Find matching items in API data
            const matches = apiData.filter((item) => item.strname === group.rmoName);

            matches.forEach((item) => {
                this.aggregateStats(groupStats, item);
            });

            // Add to service total
            for (const key in groupStats) {
                if (typeof groupStats[key] === 'number') {
                    // Careful filtering only number keys from getZeroStats
                    // But since groupStats is initialized with getZeroStats, it should be fine
                    // cast to any to avoid TS index errors for now, or assume keys match
                    (serviceTotalStats as any)[key] += (groupStats as any)[key];
                }
            }

            return {
                id: group.id,
                name: group.name,
                stats: groupStats,
            };
        });

        return [
            {
                service: {
                    id: service.id,
                    name: service.name,
                    rmoName: service.rmoName,
                    totalStats: serviceTotalStats,
                    groups: groupsWithStats,
                },
            },
        ];
    }

    private async getGroupStatistics(groupId: number, apiData: ApiStatItem[]) {
        const group = await this.prisma.group.findUnique({
            where: { id: groupId },
        });

        if (!group) {
            throw new NotFoundException(`Group with ID ${groupId} not found`);
        }

        const groupStats = this.getZeroStats();
        const matches = apiData.filter((item) => item.strname === group.rmoName);

        matches.forEach((item) => {
            this.aggregateStats(groupStats, item);
        });

        return {
            group: {
                id: group.id,
                name: group.name,
                stats: groupStats,
            },
        };
    }
}
