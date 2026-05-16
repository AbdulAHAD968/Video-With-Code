import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const SESSION_FILE = path.join(process.cwd(), 'public', '.render-session.json');

export async function GET() {
  try {
    if (fs.existsSync(SESSION_FILE)) {
      const data = JSON.parse(fs.readFileSync(SESSION_FILE, 'utf-8'));
      return NextResponse.json(data);
    }
    return NextResponse.json(null);
  } catch {
    return NextResponse.json(null);
  }
}
