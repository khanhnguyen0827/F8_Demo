import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async getStats() {
    try {
      // 1. Lấy dữ liệu thống kê tổng hợp (Summary Stats)
      const summaryStatsSql = `
        SELECT 
            SUM(CASE WHEN VAI_TRO = 'SOAN_THAO' AND ID_VB = 0 THEN 1 ELSE 0 END) AS DRAFTING,
            SUM(CASE WHEN VAI_TRO IN ('KY_NHAY', 'KT_TTVB') AND ID_VB = 0 THEN 1 ELSE 0 END) AS WAITING,
            SUM(CASE WHEN ID_VB > 0 THEN 1 ELSE 0 END) AS ISSUED,
            COUNT(*) AS TOTAL
        FROM VANBAN.QH_VANBAN_DTVB
        WHERE DISABLE = 0
      `;
      const summaryResult = await this.databaseService.execute<any>(summaryStatsSql);
      const summary = summaryResult[0] || { DRAFTING: 0, WAITING: 0, ISSUED: 0, TOTAL: 0 };

      // 2. Lấy danh sách 10 dự thảo văn bản mới nhất (Detailed List)
      const latestDtvbSql = `
        SELECT 
            q.ID_AUTO AS ID,
            q.VAI_TRO,
            q.ID_VB,
            v.TRICH_YEU AS TITLE,
            dv.TEN_DV AS UNIT,
            pb.TEN_PB AS DEPARTMENT,
            nv.FIRSTNAME || ' ' || nv.LASTNAME AS AUTHOR,
            TO_CHAR(v.NGAY_TAO, 'DD/MM/YYYY') AS DATE_STR,
            (CASE 
                WHEN q.ID_VB > 0 THEN 'Đã ban hành'
                WHEN q.VAI_TRO = 'SOAN_THAO' THEN 'Đang soạn thảo'
                WHEN q.VAI_TRO = 'KY_NHAY' THEN 'Đang xin ý kiến'
                ELSE 'Chờ phê duyệt'
             END) AS STATUS_TEXT
        FROM VANBAN.QH_VANBAN_DTVB q
        LEFT JOIN VANBAN.VAN_BAN v ON q.ID_VB = v.ID_VB
        LEFT JOIN VANBAN.DM_DON_VI dv ON q.ID_DV = dv.ID_DV
        LEFT JOIN VANBAN.DM_PHONG_BAN pb ON q.ID_PB = pb.ID_PB
        LEFT JOIN VANBAN.DM_NHAN_VIEN nv ON q.ID_NV_THUC_HIEN = nv.ID_NV AND q.ID_DV = nv.ID_DV
        WHERE q.DISABLE = 0
        ORDER BY v.NGAY_TAO DESC
        FETCH FIRST 10 ROWS ONLY
      `;
      const records = await this.databaseService.execute<any>(latestDtvbSql);

      return {
        summary: {
          total: 1284, // Giữ nguyên các thông số ví dụ khác
          incoming: 342,
          completed: 892,
          users: 56,
          dtvb: {
            total: summary.TOTAL || 0,
            drafting: summary.DRAFTING || 0,
            waiting: summary.WAITING || 0,
            issued: summary.ISSUED || 0,
          }
        },
        dtvb_records: records.map(r => ({
          id: r.ID,
          type: r.VAI_TRO === 'SOAN_THAO' ? 'Nội bộ' : 'Văn bản đi', // Phân loại sơ bộ
          title: r.TITLE || '(Không có tiêu đề)',
          unit: r.UNIT || '(Không xác định)',
          department: r.DEPARTMENT || '(Không xác định)',
          author: r.AUTHOR || 'Hệ thống',
          status: r.STATUS_TEXT,
          date: r.DATE_STR
        }))
      };
    } catch (err) {
      this.logger.error('Lỗi khi lấy dữ liệu Dashboard: ' + err.message);
      // Khi có lỗi DB, trả về dữ liệu mẫu để Dashboard không bị trống (Fail-safe)
      return this.getMockFallback();
    }
  }

  private getMockFallback() {
    return {
      summary: { total: 0, incoming: 0, completed: 0, users: 0, dtvb: { total: 0, drafting: 0, waiting: 0, issued: 0 } },
      dtvb_records: []
    };
  }
}
