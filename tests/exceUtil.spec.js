const ExcelJS = require('exceljs');

// Fix: Removed the 'function' keyword to use valid arrow function syntax
const test = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('My Sheet');
    
    sheet.columns = [
      { header: 'Id', key: 'id', width: 10 },
      { header: 'Name', key: 'name', width: 32 }
    ];
    
    await workbook.xlsx.writeFile('export.xlsx');
    console.log('Excel file created successfully!');
};

test().catch(err => console.error('Error creating file:', err));