import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as oracledb from 'oracledb';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private pool: oracledb.Pool;

  constructor(private configService: ConfigService) {
    // Kích hoạt Thin Mode của node-oracledb
    const thinMode = this.configService.get<string>('ORACLE_THIN_MODE') === 'true';
    if (thinMode) {
      // Thin mode được tự động kích hoạt nếu không có Oracle Client được cấu hình
      this.logger.log('Đang khởi tạo Oracle Database ở chế độ THIN MODE');
    }
  }

  async onModuleInit() {
    try {
      this.pool = await oracledb.createPool({
        user: this.configService.get<string>('ORACLE_USER'),
        password: this.configService.get<string>('ORACLE_PASSWORD'),
        connectString: this.configService.get<string>('ORACLE_CONNECT_STRING'),
        poolMin: 2,
        poolMax: 10,
        poolIncrement: 1,
      });
      this.logger.log('Kết nối thành công tới Oracle Connection Pool');
    } catch (err) {
      this.logger.error('Lỗi khi khởi tạo Oracle Pool: ' + err.message);
      // Giải thích lỗi Oracle tiếng Việt
      if (err.message.includes('ORA-12541')) {
        this.logger.error('Lỗi ORA-12541: Không tìm thấy Listener tại địa chỉ cấu hình.');
      }
    }
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.close(0);
      this.logger.log('Đã đóng Oracle Connection Pool');
    }
  }

  async execute<T>(sql: string, params: any = [], options: oracledb.ExecuteOptions = {}): Promise<T[]> {
    let connection: oracledb.Connection;
    try {
      connection = await this.pool.getConnection();
      const result = await connection.execute(sql, params, {
        ...options,
        outFormat: oracledb.OUT_FORMAT_OBJECT,
      });
      return result.rows as T[];
    } catch (err) {
      this.logger.error(`Lỗi thực thi SQL: ${sql}`);
      this.logger.error(err.message);
      throw err;
    } finally {
      if (connection) {
        try {
          await connection.close();
        } catch (err) {
          this.logger.error('Lỗi khi đóng connection: ' + err.message);
        }
      }
    }
  }
}
