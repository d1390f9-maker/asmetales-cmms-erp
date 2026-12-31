import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { DataSource } from 'typeorm';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';

@ApiTags('Health')
@Controller('health')
@SkipThrottle()
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Health check público' })
  async check() {
    const dbOk = this.dataSource.isInitialized;
    let redisOk = false;
    try {
      const Redis = require('ioredis');
      const client = new Redis({
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || undefined,
        connectTimeout: 2000,
        lazyConnect: true,
      });
      await client.connect();
      await client.ping();
      redisOk = true;
      client.disconnect();
    } catch {}
    return {
      status: dbOk ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: dbOk ? 'connected' : 'disconnected',
      redis: redisOk ? 'connected' : 'disconnected',
      version: process.env.npm_package_version || '0.1.0',
    };
  }

  @Get('detailed')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Health detallado (super admin)' })
  async detailed() {
    const mem = process.memoryUsage();
    const dbOk = this.dataSource.isInitialized;

    let dbSize = '0 MB';
    let dbConnections = 0;
    let tableStats: any[] = [];
    try {
      const [sizeRow] = await this.dataSource.query(`SELECT pg_size_pretty(pg_database_size(current_database())) as size`);
      dbSize = sizeRow?.size || '0 MB';

      const [connRow] = await this.dataSource.query(`SELECT count(*) as total FROM pg_stat_activity WHERE datname = current_database()`);
      dbConnections = parseInt(connRow?.total || '0');

      tableStats = await this.dataSource.query(`
        SELECT schemaname, relname as table_name,
          n_live_tup as row_count,
          pg_size_pretty(pg_total_relation_size(relid)) as total_size
        FROM pg_stat_user_tables
        ORDER BY n_live_tup DESC LIMIT 20
      `);
    } catch { /* ignore if queries fail */ }

    return {
      status: dbOk ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime_seconds: Math.round(process.uptime()),
      uptime_human: formatUptime(process.uptime()),
      node_version: process.version,
      platform: process.platform,
      memory: {
        rss_mb: Math.round(mem.rss / 1024 / 1024),
        heap_used_mb: Math.round(mem.heapUsed / 1024 / 1024),
        heap_total_mb: Math.round(mem.heapTotal / 1024 / 1024),
        external_mb: Math.round(mem.external / 1024 / 1024),
      },
      database: {
        connected: dbOk,
        size: dbSize,
        active_connections: dbConnections,
        top_tables: tableStats.map(t => ({
          table: t.table_name,
          rows: parseInt(t.row_count),
          size: t.total_size,
        })),
      },
    };
  }
}

function formatUptime(secs: number): string {
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  parts.push(`${m}m`);
  return parts.join(' ');
}
