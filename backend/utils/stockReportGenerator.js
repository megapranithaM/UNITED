const PDFDocument = require('pdfkit');

/**
 * Generate a stock report PDF showing all products with inventory details
 * @param {Array} products - Array of product documents
 * @param {WritableStream} stream - Response stream to pipe PDF to
 */
const generateStockReportPDF = (products, stream) => {
  const doc = new PDFDocument({ margin: 50, size: 'A4' });
  doc.pipe(stream);

  // ─── Header ────────────────────────────────────────────────
  doc
    .fontSize(24)
    .fillColor('#1a237e')
    .text('UNITED FABRICATORS', { align: 'center' });
  doc
    .fontSize(10)
    .fillColor('#666')
    .text('Stock Inventory Report', { align: 'center' });
  doc.moveDown();
  doc
    .fontSize(9)
    .fillColor('#999')
    .text(`Generated on: ${new Date().toLocaleDateString('en-IN')} at ${new Date().toLocaleTimeString('en-IN')}`, {
      align: 'center',
    });

  doc.moveTo(50, doc.y + 10).lineTo(545, doc.y + 10).strokeColor('#1a237e').lineWidth(2).stroke();
  doc.moveDown(2);

  // ─── Summary ───────────────────────────────────────────────
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStock = products.filter((p) => p.stock < 10).length;

  doc.fontSize(12).fillColor('#1a237e').text('Inventory Summary');
  doc.moveDown(0.5);
  doc.fontSize(10).fillColor('#333');
  doc.text(`Total Products: ${totalProducts}`);
  doc.text(`Total Stock Units: ${totalStock.toLocaleString()}`);
  doc.text(`Total Inventory Value: Rs. ${totalValue.toLocaleString()}`);
  doc.text(`Low Stock Items (< 10 units): ${lowStock}`);
  doc.moveDown(2);

  // ─── Stock Table ───────────────────────────────────────────
  const tableTop = doc.y;
  const colX = { name: 50, category: 220, stock: 340, price: 410, value: 480 };

  // Table header
  doc.rect(50, tableTop, 495, 25).fillColor('#1a237e').fill();
  doc.fontSize(9).fillColor('#fff');
  doc.text('Product Name', colX.name + 5, tableTop + 7);
  doc.text('Category', colX.category, tableTop + 7);
  doc.text('Stock', colX.stock, tableTop + 7);
  doc.text('Price (Rs.)', colX.price, tableTop + 7);
  doc.text('Value (Rs.)', colX.value, tableTop + 7);

  // Table rows
  let rowY = tableTop + 30;
  doc.fillColor('#333');

  products.forEach((product, index) => {
    if (rowY > 700) {
      doc.addPage();
      rowY = 50;
    }

    const bgColor = index % 2 === 0 ? '#f5f5f5' : '#ffffff';
    doc.rect(50, rowY - 5, 495, 22).fillColor(bgColor).fill();

    // Highlight low stock in red
    const stockColor = product.stock < 10 ? '#e53935' : '#333';

    doc.fontSize(8).fillColor('#333');
    doc.text(product.name.substring(0, 25), colX.name + 5, rowY);
    doc.text(product.category, colX.category, rowY);
    doc.fillColor(stockColor).text(product.stock.toString(), colX.stock, rowY);
    doc.fillColor('#333').text(product.price.toLocaleString(), colX.price, rowY);
    doc.text((product.price * product.stock).toLocaleString(), colX.value, rowY);

    rowY += 25;
  });

  // ─── Footer ────────────────────────────────────────────────
  doc.moveDown(3);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#ccc').lineWidth(0.5).stroke();
  doc.moveDown();
  doc
    .fontSize(8)
    .fillColor('#999')
    .text('United Fabricators - Confidential Stock Report', { align: 'center' });

  doc.end();
};

module.exports = { generateStockReportPDF };
