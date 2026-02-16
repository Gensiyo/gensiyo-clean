// middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  // 你原来的逻辑照旧
  return NextResponse.next();
}

export const config = {
  matcher: [
    /**
     * 匹配所有页面路由，但排除：
     * - /api
     * - /_next (静态资源)
     * - 任何带“扩展名”的文件（如 .svg .png .js .css）
     */
    "/((?!api|_next|.*\\..*).*)",
  ],
};

