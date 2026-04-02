export async function fetchSheet(url) {
  const response = await fetch(url);
  const text = await response.text();
  
  const rows = text.trim().split('\n');
  const headers = rows[0].split(',').map(h => h.trim().replace(/"/g, ''));
  
  return rows.slice(1).map(row => {
    const values = row.split(',').map(v => v.trim().replace(/"/g, ''));
    return headers.reduce((obj, header, i) => {
      obj[header] = values[i] || '';
      return obj;
    }, {});
  });
}