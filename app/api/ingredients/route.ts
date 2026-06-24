import { AxiosError } from "axios";
import { globalAPI } from "../api";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const response = await globalAPI.get("/ingredients");
    return NextResponse.json(response.data);
  } catch (error) {
    const err = error as AxiosError;
    return NextResponse.json(
      { error: err.response?.data || err.message },
      {
        status: err.status || 500,
      },
    );
  }
};
