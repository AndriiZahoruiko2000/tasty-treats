import { NextResponse } from "next/server";
import { globalAPI } from "../../api";

export const GET = async () => {
  const response = await globalAPI.get("/recipes/popular");
  return NextResponse.json(response.data);
};
