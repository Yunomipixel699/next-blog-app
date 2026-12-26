import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabase";

export const requireAdmin = async (req: Request) => {
  const token = req.headers.get("Authorization");
  if (token) {
    const { data, error } = await supabase.auth.getUser(token);
    if (!error && data.user && !data.user.is_anonymous) return null;
  }

  return NextResponse.json({ error: "ログインが必要です" }, { status: 401 });
};