import { NextResponse } from 'next/server';

/**
 * 학생 행동 분석 요청을 처리하여 GAS 백엔드로 전달하는 API 라우트
 */
export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: '내용을 입력해주세요.' }, { status: 400 });
    }

    const gasUrl = process.env.GAS_URL;
    const authKey = process.env.AUTH_KEY;

    if (!gasUrl || !authKey) {
      return NextResponse.json(
        { error: '서버 환경 변수가 설정되지 않았습니다.' },
        { status: 500 }
      );
    }

    // GAS 백엔드로 요청 전송
    const response = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        authKey,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: result.error || 'GAS 서버 오류가 발생했습니다.' },
        { status: response.status }
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json(
      { error: '서버 내부 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
