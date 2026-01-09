import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const client = await pool.connect();

    // 쿼리: 재고 목록(inventoryListRes) 추가됨
    const [
      intakeRes,
      inventoryRes,
      productionRes,
      salesRes,
      logsRes,
      prodListRes,
      invListRes,
    ] = await Promise.all([
      client.query(
        `SELECT * FROM agri_intake ORDER BY recorded_at DESC LIMIT 20`
      ),
      client.query(
        `SELECT COUNT(*) as risk_count FROM agri_inventory WHERE risk_level IN ('주의', '긴급')`
      ),
      client.query(
        `SELECT AVG(progress) as avg_rate FROM agri_production WHERE status = 'running'`
      ),
      client.query(`SELECT * FROM agri_sales ORDER BY id ASC`),
      client.query(`SELECT * FROM agri_logs ORDER BY created_at DESC LIMIT 5`),
      client.query(`SELECT * FROM agri_production ORDER BY line_name ASC`),
      client.query(`SELECT * FROM agri_inventory ORDER BY expiry_date ASC`), // 🌟 재고 목록 추가
    ]);

    const recentIntakes = intakeRes.rows;
    const avgBrix =
      recentIntakes.slice(0, 10).length > 0
        ? (
            recentIntakes
              .slice(0, 10)
              .reduce((acc: any, cur: any) => acc + (cur.brix || 0), 0) /
            recentIntakes.slice(0, 10).length
          ).toFixed(1)
        : 0;

    const data = {
      cards: {
        avgBrix,
        riskCount: inventoryRes.rows[0]?.risk_count || 0,
        operationRate: productionRes.rows[0]?.avg_rate
          ? parseFloat(productionRes.rows[0].avg_rate).toFixed(1)
          : 0,
        currentMonthSales:
          salesRes.rows.find((r: any) => r.month === '1월')?.predicted_sales ||
          0,
      },
      charts: {
        qualityLabels: recentIntakes
          .slice(0, 10)
          .map((r: any) => r.item_name)
          .reverse(),
        qualityValues: recentIntakes
          .slice(0, 10)
          .map((r: any) => r.brix)
          .reverse(),
        salesLabels: salesRes.rows.map((r: any) => r.month),
        salesActual: salesRes.rows.map((r: any) => r.actual_sales),
        salesPredicted: salesRes.rows.map((r: any) => r.predicted_sales),
      },
      logs: logsRes.rows,
      intakeList: recentIntakes,
      productionList: prodListRes.rows,
      inventoryList: invListRes.rows, // 🌟 프론트로 전달
    };

    client.release();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Database Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { supplier, item_name, weight, brix, acidity, moisture } = body;

    let ai_grade = '보통 (B)';
    let action_recommend = '일반 가공';

    if (brix >= 14) {
      ai_grade = '특등급 (Premium)';
      action_recommend = '건조 칩 (High Margin)';
    } else if (brix < 11) {
      ai_grade = '미달 (Low)';
      action_recommend = '반품 권고 (AI Alert)';
    } else {
      action_recommend = '주스/즙 가공';
    }

    const client = await pool.connect();
    await client.query(
      `INSERT INTO agri_intake (supplier, item_name, weight, brix, acidity, moisture, ai_grade, action_recommend, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'completed')`,
      [
        supplier,
        item_name,
        weight,
        brix,
        acidity,
        moisture,
        ai_grade,
        action_recommend,
      ]
    );

    if (ai_grade.includes('미달')) {
      await client.query(
        `INSERT INTO agri_logs (type, title, message) VALUES ('alert', '저품질 원물 입고됨', $1)`,
        [`${supplier} - ${item_name} (${brix} Brix) 반품 권고`]
      );
    }

    client.release();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Post Error:', error);
    return NextResponse.json({ error: 'Save Failed' }, { status: 500 });
  }
}
