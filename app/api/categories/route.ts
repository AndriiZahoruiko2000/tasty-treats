import { NextResponse } from "next/server";
import { globalAPI } from "../api";

export const GET = async () => {
  const response = await globalAPI.get("/categories");
  return NextResponse.json(response.data);
};
