// Ganti dengan ID Spreadsheet Anda
const SPREADSHEET_ID = '1JSIbJdllfH7N4JLHMbYC9FeJNgzz7sQc8rHlSQeHno4';
const SHEET_NAME = 'Data Pegawai';

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')  // Memanggil file Index.html
    .evaluate()
    .setTitle('Form Input Pegawai');                  // Judul jendela browser
}

// Fungsi dipanggil dari client untuk menyimpan data
function tambahData(nama, nip, email, unit, jabatan) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME);
  // Menambah baris baru dengan data pegawai
  sheet.appendRow([nama, nip, email, unit, jabatan]);
}
