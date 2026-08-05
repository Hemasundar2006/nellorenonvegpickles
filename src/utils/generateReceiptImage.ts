import { CartItem } from '@/context/CartContext';

export interface ReceiptData {
  orderId: string;
  orderDate: string;
  customerName: string;
  phone: string;
  address: string;
  cityState: string;
  pincode: string;
  country: string;
  shippingType: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
}

export function generateReceiptImage(data: ReceiptData): string {
  if (typeof window === 'undefined') return '';

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Calculate dynamic height based on number of items
  const baseHeight = 540;
  const itemRowHeight = 34;
  const height = Math.max(740, baseHeight + data.items.length * itemRowHeight);
  const width = 720;

  canvas.width = width;
  canvas.height = height;

  // 1. Background Fill with subtle parchment tint
  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, width, height);

  // 2. Outer Decorative Double Borders
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, width - 24, height - 24);

  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(18, 18, width - 36, height - 36);

  // 3. Top Banner Header (Gradient Maroon)
  const grad = ctx.createLinearGradient(0, 24, width, 120);
  grad.addColorStop(0, '#7F1D1D');
  grad.addColorStop(0.5, '#451A03');
  grad.addColorStop(1, '#991B1B');
  ctx.fillStyle = grad;
  ctx.fillRect(24, 24, width - 48, 110);

  // Header Title
  ctx.fillStyle = '#FFFBEB';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('NELLORE NON VEG PICKLES', width / 2, 65);

  ctx.fillStyle = '#FDE68A';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText('Authentic Homemade Nellore Non-Veg Pickles (Chicken, Mutton, Prawn, Fish, Crab)', width / 2, 88);

  ctx.fillStyle = '#FEF3C7';
  ctx.font = 'italic 11px system-ui, sans-serif';
  ctx.fillText('Handcrafted by Pari in Nellore • Direct WhatsApp: +91 9052421707', width / 2, 108);

  // 4. Order Info Bar
  ctx.fillStyle = '#FEF3C7';
  ctx.fillRect(30, 145, width - 60, 36);
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 1;
  ctx.strokeRect(30, 145, width - 60, 36);

  ctx.fillStyle = '#78350F';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`ORDER ID: #${data.orderId}`, 45, 168);

  ctx.textAlign = 'right';
  ctx.fillText(`DATE: ${data.orderDate}`, width - 45, 168);

  // 5. Customer & Shipping Info Card
  ctx.fillStyle = '#FDF6E2';
  ctx.fillRect(30, 190, width - 60, 95);
  ctx.strokeStyle = '#E5D5B5';
  ctx.strokeRect(30, 190, width - 60, 95);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#991B1B';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('CUSTOMER & DELIVERY DETAILS', 45, 212);

  ctx.fillStyle = '#451A03';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(`Customer: ${data.customerName}`, 45, 234);
  ctx.fillText(`WhatsApp Phone: ${data.phone}`, 380, 234);

  const fullAddr = `${data.address}, ${data.cityState} - ${data.pincode} (${data.country})`;
  ctx.fillText(`Delivery Address: ${fullAddr.length > 60 ? fullAddr.substring(0, 58) + '...' : fullAddr}`, 45, 254);
  ctx.fillText(`Shipping Mode: ${data.shippingType}${data.notes ? ` • Note: ${data.notes}` : ''}`, 45, 274);

  // 6. Ordered Items Table Header
  let startY = 300;
  ctx.fillStyle = '#78350F';
  ctx.fillRect(30, startY, width - 60, 30);

  ctx.fillStyle = '#FFFBEB';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('#  ITEM NAME', 45, startY + 20);
  ctx.textAlign = 'center';
  ctx.fillText('WEIGHT', 380, startY + 20);
  ctx.fillText('QTY', 470, startY + 20);
  ctx.textAlign = 'right';
  ctx.fillText('TOTAL (INR)', width - 45, startY + 20);

  // 7. Table Rows
  startY += 30;
  ctx.font = '12px system-ui, sans-serif';

  data.items.forEach((item, index) => {
    ctx.fillStyle = index % 2 === 0 ? '#FFFFFF' : '#FEF3C7';
    ctx.fillRect(30, startY, width - 60, itemRowHeight);
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 0.5;
    ctx.strokeRect(30, startY, width - 60, itemRowHeight);

    ctx.fillStyle = '#1C1917';
    ctx.textAlign = 'left';
    const itemName = item.product.name.length > 36 ? item.product.name.substring(0, 34) + '...' : item.product.name;
    ctx.fillText(`${index + 1}.  ${itemName}`, 45, startY + 21);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#78350F';
    ctx.fillText(item.selectedWeight, 380, startY + 21);

    ctx.fillStyle = '#1C1917';
    ctx.fillText(`x ${item.quantity}`, 470, startY + 21);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(`₹${item.unitPrice * item.quantity}`, width - 45, startY + 21);
    ctx.font = '12px system-ui, sans-serif';

    startY += itemRowHeight;
  });

  // 8. Total Summary Section
  startY += 15;
  ctx.fillStyle = '#FEF3C7';
  ctx.fillRect(30, startY, width - 60, 65);
  ctx.strokeStyle = '#D97706';
  ctx.strokeRect(30, startY, width - 60, 65);

  ctx.fillStyle = '#78350F';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Packaging: 100% Shock & Leak-Proof International Pack', 45, startY + 28);
  ctx.fillText('Order Freshness: Made Fresh to Order (No Pre-stock)', 45, startY + 48);

  ctx.textAlign = 'right';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillStyle = '#991B1B';
  ctx.fillText(`TOTAL AMOUNT: ₹${data.subtotal}`, width - 45, startY + 40);

  // 9. Order Status Stamp / Badge
  startY += 80;
  ctx.fillStyle = '#ECFDF5';
  ctx.fillRect(30, startY, 400, 65);
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, startY, 400, 65);

  ctx.fillStyle = '#047857';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('✔ OFFICIAL ORDER INVOICE', 45, startY + 28);

  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#374151';
  ctx.fillText('Direct Order with Pari (Nellore Non Veg Pickles)', 45, startY + 48);

  // 10. Official Seal Stamp on Right
  ctx.save();
  ctx.translate(width - 150, startY + 30);
  ctx.rotate(-0.08);

  ctx.strokeStyle = '#991B1B';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-100, -25, 200, 50);

  ctx.fillStyle = '#991B1B';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('NELLORE NON VEG PICKLES', 0, -5);
  ctx.font = '9px system-ui, sans-serif';
  ctx.fillText('★ VERIFIED ORDER • NELLORE ★', 0, 12);
  ctx.restore();

  // 11. Footer Notes
  ctx.fillStyle = '#78350F';
  ctx.font = 'italic 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Thank you for ordering with Nellore Non Veg Pickles! Direct WhatsApp: +91 9052421707',
    width / 2,
    height - 35
  );

  return canvas.toDataURL('image/png');
}

export function downloadReceiptAsImage(data: ReceiptData) {
  const dataUrl = generateReceiptImage(data);
  if (!dataUrl) return;

  const link = document.createElement('a');
  link.download = `Nellore_Non_Veg_Pickles_Bill_${data.orderId}.png`;
  link.href = dataUrl;
  link.click();
}
