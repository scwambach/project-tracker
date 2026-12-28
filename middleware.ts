import { NextRequest, NextResponse } from "next/server";
import { requireSignIn } from "@/lib/auth";

// No matcher, so this covers every path, including the scripts that hold the repo list.
export async function middleware(request: NextRequest) {
  return (await requireSignIn(request)) ?? NextResponse.next();
}
