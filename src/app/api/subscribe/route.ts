import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), "emails.json");
    let emails = [];

    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf8");
      emails = JSON.parse(data);
    }

    emails.push({ email, date: new Date().toISOString() });

    fs.writeFileSync(filePath, JSON.stringify(emails, null, 2));

    return NextResponse.json({ message: "Email enregistré avec succès!" });
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
