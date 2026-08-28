import { google } from 'googleapis';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: 'A2:Z',
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return NextResponse.json({ data: [] });
    }

    const data = rows.map((row: string[], index: number) => {
      const members = [row[2], row[6], row[10], row[14]].filter(member => member && member.trim() !== '');
      
      const teamNumberStr = row[1]?.trim() || '';
      return {
        id: teamNumberStr ? `${teamNumberStr}-${index}` : `TEAM-${index}`,
        teamNumber: teamNumberStr,
        title: row[18],
        guide: row[19],
        domain: row[22],
        abstractText: row[23],
        members,
      };
    }).filter((item) => item.teamNumber); // Filter out empty rows

    // Sort by team number (numerically if possible)
    data.sort((a, b) => {
      const numA = parseInt(a.teamNumber.replace(/\D/g, ''), 10) || 0;
      const numB = parseInt(b.teamNumber.replace(/\D/g, ''), 10) || 0;
      return numA - numB;
    });

    return NextResponse.json({ data });
  } catch (error: unknown) {
    console.error('Error fetching data from Google Sheets:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
