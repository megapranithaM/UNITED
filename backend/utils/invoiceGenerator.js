const PDFDocument = require('pdfkit');

/**
 * Generate a professional invoice PDF and pipe it to a writable stream
 * @param {Object} order - The order document (populated with user)
 * @param {WritableStream} stream - Response stream to pipe PDF to
 */
const generateInvoicePDF = (order, stream) => {
  const doc = new PDFDocument({ margin: 40, size: 'A4' });
  doc.pipe(stream);

  const primaryColor = '#1a237e'; // Industrial Navy
  const accentColor = '#f9a825';  // Premium Gold
  const textColor = '#333333';
  const labelColor = '#777777';

  // Helper function for dividers
  const hr = (y) => {
    doc.strokeColor('#dddddd').lineWidth(1).moveTo(40, y).lineTo(555, y).stroke();
  };

  // ─── HEADER ──────────────────────────────────────────────
  doc.fillColor(primaryColor).fontSize(28).text('UF', 40, 45, { continued: true })
     .fillColor(accentColor).text('.', { continued: true })
     .fontSize(18).fillColor(primaryColor).text(' UNITED FABRICATORS', 80, 52);

  doc.fontSize(9).fillColor(labelColor);
  doc.text('Industrial Solutions & Metal Fabrication', 85, 75);
  doc.text('GSTIN: 22AAAAA0000A1Z5 | PAN: AAAAA0000A', 85, 87);
  doc.text('Email: unitedfabs@gmail.com | Phone: 080-27831800', 85, 99);

  // Invoice identifiers aligned right
  doc.fontSize(20).fillColor(primaryColor).text('PURCHASE REPORT', 0, 45, { align: 'right' });
  doc.fontSize(10).fillColor(labelColor).text('Report No:', 380, 75, { width: 80, align: 'right' });
  doc.fillColor(textColor).text(`INV-${order._id.toString().slice(-8).toUpperCase()}`, 470, 75, { align: 'left' });

  doc.fillColor(labelColor).text('Date:', 380, 90, { width: 80, align: 'right' });
  doc.fillColor(textColor).text(new Date(order.createdAt).toLocaleDateString('en-IN'), 470, 90, { align: 'left' });

  doc.fillColor(labelColor).text('Order Status:', 380, 105, { width: 80, align: 'right' });
  doc.fillColor(textColor).text(order.status, 470, 105, { align: 'left' });

  hr(125);

  // ─── BILLING & SHIPPING ADDRESS ──────────────────────────
  const customerName = order.user?.name || 'N/A';
  const customerEmail = order.user?.email || 'N/A';
  
  doc.fontSize(11).fillColor(primaryColor).text('Bill To:', 40, 140);
  doc.fontSize(10).fillColor(textColor);
  doc.text(customerName, 40, 155);
  doc.fillColor(labelColor).text(customerEmail, 40, 170);

  if (order.shippingAddress) {
    doc.fontSize(11).fillColor(primaryColor).text('Ship To:', 300, 140);
    doc.fontSize(10).fillColor(textColor);
    doc.text(`${order.shippingAddress.address},`, 300, 155);
    doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state}`, 300, 170);
    doc.text(`PIN: ${order.shippingAddress.pincode}`, 300, 185);
  }

  hr(220);

  // ─── ITEMS TABLE ─────────────────────────────────────────
  const tableTop = 240;
  const colItem = 40;
  const colQty = 320;
  const colPrice = 380;
  const colAmount = 480;

  // Table Header
  doc.rect(40, tableTop, 515, 25).fillColor(primaryColor).fill();
  doc.fillColor('#ffffff').fontSize(10);
  doc.text('Item Description', colItem + 10, tableTop + 7);
  doc.text('Qty', colQty, tableTop + 7, { width: 40, align: 'center' });
  doc.text('Unit Price', colPrice, tableTop + 7, { width: 80, align: 'right' });
  doc.text('Total', colAmount, tableTop + 7, { width: 65, align: 'right' });

  // Table Rows
  let y = tableTop + 35;
  doc.fillColor(textColor).fontSize(9);

  let subtotal = 0;

  order.items.forEach((item, i) => {
    if (y > 700) {
      doc.addPage();
      y = 50;
    }
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    // Zebra striping
    if (i % 2 === 0) {
      doc.rect(40, y - 5, 515, 20).fillColor('#f8f9fa').fill();
    }
    
    doc.fillColor(textColor);
    doc.text(item.name, colItem + 10, y, { width: 260 });
    doc.text(item.quantity.toString(), colQty, y, { width: 40, align: 'center' });
    doc.text(`Rs. ${item.price.toLocaleString()}`, colPrice, y, { width: 80, align: 'right' });
    doc.text(`Rs. ${itemTotal.toLocaleString()}`, colAmount, y, { width: 65, align: 'right' });
    
    y += 20;
  });

  hr(y + 10);

  // ─── SUMMARY BLOCK ───────────────────────────────────────
  const summaryTop = y + 25;
  
  // Tax calculation assumption (e.g., prices include 18% GST or added)
  // Let's assume totalAmount is the grand total. If subtotal is equal to totalAmount, 
  // we can extrapolate Tax for display purposes. 
  // Let's assume Grand Total = Subtotal + 18% Tax for a realistic B2B look:
  // Actually, we'll keep the grand total equal to order.totalAmount, 
  // and derive a mock "Tax (18% inclusive)" so math adds up without changing db values.
  
  const total = order.totalAmount;
  const taxableValue = total / 1.18;
  const taxAmount = total - taxableValue;

  // Summary labels
  doc.fontSize(10).fillColor(labelColor);
  doc.text('Taxable Amount:', 350, summaryTop, { width: 100, align: 'right' });
  doc.text('GST (18% inclusive):', 350, summaryTop + 20, { width: 100, align: 'right' });
  
  // Summary values
  doc.fillColor(textColor);
  doc.text(`Rs. ${taxableValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 470, summaryTop, { width: 75, align: 'right' });
  doc.text(`Rs. ${taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 470, summaryTop + 20, { width: 75, align: 'right' });

  // Grand Total Box
  doc.rect(340, summaryTop + 45, 215, 30).fillColor(primaryColor).fill();
  doc.fillColor('#ffffff').fontSize(12).text('Grand Total:', 350, summaryTop + 54);
  doc.text(`Rs. ${total.toLocaleString()}`, 450, summaryTop + 54, { width: 95, align: 'right' });

  // Payment info on left side
  doc.fontSize(10).fillColor(primaryColor).text('Payment Information', 40, summaryTop);
  doc.fontSize(9).fillColor(textColor);
  doc.text('Method: Cash on Delivery (COD)', 40, summaryTop + 15);
  doc.text('Note: Please pay the total amount to the delivery executive.', 40, summaryTop + 30);

  // ─── FOOTER ──────────────────────────────────────────────
  doc.rect(40, 750, 515, 30).fillColor('#f8f9fa').fill();
  doc.fontSize(8).fillColor(labelColor).text(
    'Terms & Conditions: 1. Payment is due within 30 days. 2. Goods once sold cannot be returned without valid authorization.', 
    50, 755, { width: 495, align: 'center' }
  );
  doc.text('This is a computer-generated report and does not require a physical signature.', 50, 768, { width: 495, align: 'center' });

  doc.end();
};

module.exports = { generateInvoicePDF };
