import { NextRequest, NextResponse } from "next/server";
import { globalAPI } from "../api";

export const GET = async (req: NextRequest) => {
  const params = Object.fromEntries(req.nextUrl.searchParams.entries());
  console.log(params);

  const response = await globalAPI.get("/recipes", { params });
  return NextResponse.json(response.data);
};
