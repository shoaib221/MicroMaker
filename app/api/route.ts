import { NextResponse } from "next/server";
import { prisma } from "@/prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/authOptions";
import Error from "next/error";

export async function GET() {

    try {
        return NextResponse.json({
            "message": "Welcome to the MicroTasker Backend API route!"
        }, { status: 200 });

    } catch (err: any) {
        console.log(err)
        return NextResponse.json({
            error: err.message
        }, { status: 200 });
    }


}


