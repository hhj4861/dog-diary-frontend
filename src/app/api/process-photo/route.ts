import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { photoId, dogId, dogName, dogBreed } = body;

    // MCP 서버로 사진 분석 요청
    const mcpResponse = await fetch('http://localhost:8080/api/analyze-photo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        photoId,
        dogId,
        dogName,
        dogBreed,
        timestamp: new Date().toISOString()
      }),
    });

    if (!mcpResponse.ok) {
      throw new Error(`MCP 서버 오류: ${mcpResponse.status}`);
    }

    const result = await mcpResponse.json();

    // 성공 응답
    return NextResponse.json({
      success: true,
      diary: result.diary,
      message: 'AI 분석이 완료되었습니다.'
    });

  } catch (error) {
    console.error('Photo processing error:', error);
    
    // 오류 응답
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.',
        message: 'AI 분석 중 오류가 발생했습니다.'
      },
      { status: 500 }
    );
  }
} 