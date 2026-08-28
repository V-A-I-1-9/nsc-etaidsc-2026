const { google } = require('googleapis');
const fs = require('fs');
const env = fs.readFileSync('.env.local', 'utf8').split('\n').reduce((acc, line) => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) acc[match[1]] = match[2].replace(/^"(.*)"$/, '$1');
  return acc;
}, {});

async function run() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: env.GOOGLE_CLIENT_EMAIL,
      private_key: env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });

  const sheets = google.sheets({ version: 'v4', auth });
  
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: env.SPREADSHEET_ID,
    range: 'A2:Z',
  });

  const rows = response.data.values;
  const data = rows.map((row) => ({
    id: row[1],
    title: row[18],
    members: [row[2], row[6], row[10], row[14]].filter(m => m)
  })).filter(i => i.id);

  console.log("Total rows with ID:", data.length);
  
  const dupes = ['14', '23', '29'];
  dupes.forEach(id => {
    console.log(`\nMatches for ID ${id}:`);
    data.filter(i => i.id === id).forEach(i => console.log(`- ${i.title} (${i.members.join(', ')})`));
  });
}
run();
