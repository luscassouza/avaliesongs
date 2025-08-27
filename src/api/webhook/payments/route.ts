import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";



const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
    // Verificar content-type para form data
    const contentType = req.headers.get("content-type");
    let id: string;
    let status: string;

    if (contentType?.includes("application/x-www-form-urlencoded")) {
        // Processar form data
        const formData = await req.formData();
        id = formData.get("id") as string;
        status = formData.get("status") as string;
    } else if (contentType?.includes("application/json")) {
        // Processar JSON (caso alguns webhooks enviem JSON)
        const body = await req.json();
        id = body.id;
        status = body.status;
    } else {
        return NextResponse.json(
            { error: "Content-Type deve ser application/x-www-form-urlencoded ou application/json" },
            { status: 400 }
        );
    }
     await supabase
        .from("payments")
        .update({ status })
        .eq("external_id", id)
        .select();
}
