import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");
  const VALID_API_KEY = /^kWfBtGM4KG3N3Sw6cumV6XiizAYqgo$/;

  if (apiKey && VALID_API_KEY.test(apiKey)) {
    return NextResponse.next();
  }

  return NextResponse.json(
    {
      error: "access from unverified source",
      message: "you should not be here",
    },
    { status: 401 }
  );
}

export const config = {
  matcher: "/api/:path*"
};
