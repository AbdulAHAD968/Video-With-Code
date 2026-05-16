import { exec } from 'child_process';
import { promisify } from 'util';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);
const SESSION_FILE = path.join(process.cwd(), 'public', '.render-session.json');

export async function POST(req) {
  try {
    const data = await req.json();
    const timestamp = Date.now();
    const outputFileName = `render-${timestamp}.mp4`;
    const outputPath = path.join(process.cwd(), 'public', 'renders', outputFileName);

    const rendersDir = path.join(process.cwd(), 'public', 'renders');
    if (!fs.existsSync(rendersDir)) {
      fs.mkdirSync(rendersDir, { recursive: true });
    }

    // Write session file BEFORE launching CLI so the preview page can fetch it
    fs.writeFileSync(SESSION_FILE, JSON.stringify(data));

    const totalMs = 45000;
    const command = `npx editframe render --url "http://localhost:3000/preview" -o "${outputPath}" --to-ms ${totalMs} --fps 30`;

    console.log('Starting local render...');
    await execAsync(command, { timeout: 300000 });

    return NextResponse.json({
      success: true,
      url: `/renders/${outputFileName}`,
      fileName: outputFileName,
    });
  } catch (error) {
    console.error('Render Error:', error);
    return NextResponse.json({
      error: 'Render failed. Make sure the dev server is running on localhost:3000.',
      details: error.message,
    }, { status: 500 });
  } finally {
    try { fs.unlinkSync(SESSION_FILE); } catch {}
  }
}
