'use client';

import React, { useState } from 'react';
import {
  X,
  Send,
  Download,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Globe,
  FileText,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { generateReceiptImage, downloadReceiptAsImage, ReceiptData } from '@/utils/generateReceiptImage';

export const CheckoutModal: React.FC = () => {
  const { cart, subtotal, isCheckoutOpen, setIsCheckoutOpen, clearCart } = useCart();

  // 2 Steps: 1 = Details & Order Review, 2 = Bill Invoice & WhatsApp Send
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 Details
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    cityState: '',
    country: 'India',
    pincode: '',
    shippingType: 'Domestic Express (India)',
    notes: '',
  });

  // Generated Order Details
  const [orderId, setOrderId] = useState('');
  const [orderDate, setOrderDate] = useState('');
  const [receiptImagePreview, setReceiptImagePreview] = useState<string>('');
  const [error, setError] = useState('');

  if (!isCheckoutOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Generate Receipt and Move to Step 2
  const handleProceedToInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setError('Please fill in your Full Name, WhatsApp Number, and Delivery Address.');
      return;
    }
    setError('');

    // Generate unique Order ID and Date
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newOrderId = `TAF-${new Date().getFullYear()}-${randomCode}`;
    const newOrderDate = new Date().toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    setOrderId(newOrderId);
    setOrderDate(newOrderDate);

    const receiptData: ReceiptData = {
      orderId: newOrderId,
      orderDate: newOrderDate,
      customerName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      cityState: formData.cityState.trim(),
      pincode: formData.pincode.trim(),
      country: formData.country.trim(),
      shippingType: formData.shippingType,
      items: cart,
      subtotal,
      notes: formData.notes.trim() || undefined,
    };

    const imageUri = generateReceiptImage(receiptData);
    setReceiptImagePreview(imageUri);
    setStep(2);
  };

  // Download Bill Image
  const handleDownloadReceipt = () => {
    const receiptData: ReceiptData = {
      orderId,
      orderDate,
      customerName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      cityState: formData.cityState.trim(),
      pincode: formData.pincode.trim(),
      country: formData.country.trim(),
      shippingType: formData.shippingType,
      items: cart,
      subtotal,
      notes: formData.notes.trim() || undefined,
    };
    downloadReceiptAsImage(receiptData);
  };

  // Send WhatsApp message with order details
  const handleWhatsAppSend = () => {
    const itemDetails = cart
      .map(
        (item, index) =>
          `${index + 1}. *${item.product.name}* (${item.selectedWeight}) x ${item.quantity} = ₹${
            item.unitPrice * item.quantity
          }`
      )
      .join('\n');

    const message = `🌶️ *NEW ORDER - NELLORE NON VEG PICKLES* 🌶️
-----------------------------------
🧾 *Order ID:* #${orderId}
📅 *Date:* ${orderDate}
💰 *Total Amount:* ₹${subtotal}
-----------------------------------
👤 *Customer Name:* ${formData.fullName.trim()}
📞 *Phone / WhatsApp:* ${formData.phone.trim()}
🏠 *Delivery Address:* ${formData.address.trim()}, ${formData.cityState.trim()}
📮 *Pincode / Zip:* ${formData.pincode.trim()} | *Country:* ${formData.country.trim()}
🚚 *Shipping Mode:* ${formData.shippingType}
${formData.notes ? `📝 *Special Notes:* ${formData.notes.trim()}\n` : ''}
-----------------------------------
📦 *ORDERED ITEMS:*
${itemDetails}

-----------------------------------
✨ *Freshness:* Made fresh by Pari in Nellore upon receiving order.
📦 *Packaging:* International Leak-Proof Sealed.
_Please confirm order preparation and shipping!_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919052421707?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  const handleFinishAndReset = () => {
    clearCart();
    setIsCheckoutOpen(false);
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-amber-50 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-amber-300 transform transition-all my-3 sm:my-6">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-red-950 via-amber-900 to-red-900 px-4 sm:px-6 py-3.5 text-amber-100 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2">
            <div className="bg-amber-800/80 p-1.5 rounded-lg border border-amber-600/50">
              {step === 1 && <User className="w-4 h-4 text-amber-300" />}
              {step === 2 && <FileText className="w-4 h-4 text-emerald-300" />}
            </div>
            <div>
              <h3 className="font-serif text-sm sm:text-base font-bold text-amber-100">
                {step === 1 && 'Step 1: Delivery Details & Order Summary'}
                {step === 2 && 'Step 2: Official Bill & WhatsApp Order'}
              </h3>
              <p className="text-[10px] text-amber-300 font-sans">
                Nellore Non Veg Pickles • Authentic Homemade Pickles by Pari
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-1.5 rounded-full text-amber-200 hover:bg-amber-800/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-2 bg-amber-200/60 border-b border-amber-300 text-xs font-bold">
          <div
            className={`py-2 text-center flex items-center justify-center gap-1 border-r border-amber-300 ${
              step === 1 ? 'bg-amber-900 text-amber-100' : 'text-amber-950'
            }`}
          >
            <span>1. Delivery Details</span>
          </div>
          <div
            className={`py-2 text-center flex items-center justify-center gap-1 ${
              step === 2 ? 'bg-amber-900 text-amber-100' : 'text-amber-950'
            }`}
          >
            <span>2. Bill & WhatsApp Order</span>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="p-4 sm:p-6 max-h-[76vh] overflow-y-auto space-y-4">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-800 px-3.5 py-2.5 rounded-xl flex items-center gap-2 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* ================= STEP 1: CUSTOMER DETAILS & REVIEW ================= */}
          {step === 1 && (
            <form onSubmit={handleProceedToInvoice} className="space-y-4">
              <div className="bg-amber-100/80 p-3 rounded-xl border border-amber-300 text-xs text-amber-950 flex items-center justify-between">
                <div>
                  <span className="text-amber-800 font-bold block">Cart Summary:</span>
                  <span className="font-serif text-sm font-extrabold text-red-950">
                    {cart.reduce((s, i) => s + i.quantity, 0)} Items • Total: ₹{subtotal}
                  </span>
                </div>
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded text-[11px] font-bold">
                  Free Leak-Proof Packing
                </span>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-amber-700 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Reddy"
                      required
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">
                    WhatsApp Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-amber-700 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 9876543210"
                      required
                      className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-amber-950 mb-1">
                  Complete Delivery Address *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-amber-700 absolute left-3 top-2.5" />
                  <textarea
                    name="address"
                    rows={2}
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House No / Flat, Street Name, Landmark"
                    required
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">City / State</label>
                  <input
                    type="text"
                    name="cityState"
                    value={formData.cityState}
                    onChange={handleChange}
                    placeholder="e.g. Hyderabad, TS"
                    className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Country *</label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-amber-700 absolute left-2.5 top-2.5" />
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="e.g. India / USA"
                      required
                      className="w-full pl-8 pr-2 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Pincode / Zip</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="e.g. 524001"
                    className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">Shipping Mode</label>
                  <select
                    name="shippingType"
                    value={formData.shippingType}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                  >
                    <option value="Domestic Express (India)">Domestic Express (India)</option>
                    <option value="International Courier (USA/UK/Global)">
                      International Courier (USA/UK/Global)
                    </option>
                    <option value="Local Pickup in Nellore">Local Pickup in Nellore</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">
                    Special Taste / Packing Notes
                  </label>
                  <input
                    type="text"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="e.g. Less spicy / Extra garlic"
                    className="w-full px-3 py-2 text-sm bg-white border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:outline-none text-amber-950"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-900 to-amber-900 hover:from-red-950 hover:to-amber-950 text-amber-100 py-3.5 rounded-xl font-serif text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Bill & Place Order via WhatsApp</span>
                </button>
              </div>
            </form>
          )}

          {/* ================= STEP 2: OFFICIAL BILL INVOICE & WHATSAPP SEND ================= */}
          {step === 2 && (
            <div className="space-y-4">
              {/* Receipt Success Banner */}
              <div className="bg-emerald-50 border border-emerald-300 p-3.5 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-700 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-emerald-950">
                    Order Bill Invoice Generated!
                  </h4>
                  <p className="text-xs text-emerald-800">
                    Order ID: <strong>#{orderId}</strong> • Total: <strong>₹{subtotal}</strong> • Customer: <strong>{formData.fullName}</strong>
                  </p>
                </div>
              </div>

              {/* Live Preview of Generated Receipt Card */}
              {receiptImagePreview && (
                <div className="relative border-2 border-amber-300 rounded-xl overflow-hidden shadow-lg bg-white">
                  <div className="max-h-72 overflow-y-auto">
                    <img
                      src={receiptImagePreview}
                      alt="Order Invoice Receipt"
                      className="w-full object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons: Download Receipt & Send to WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {/* Download Receipt Image */}
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  className="bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 py-3 px-4 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-amber-800" />
                  <span>Download Bill Image (PNG)</span>
                </button>

                {/* Send Directly to WhatsApp */}
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-4 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4 fill-current" />
                  <span>Send Order to WhatsApp (+91 9052421707)</span>
                </button>
              </div>

              {/* Back to Edit & Finish Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-amber-200 text-xs">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-amber-800 hover:text-amber-950 font-bold flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit Address Details</span>
                </button>

                <button
                  type="button"
                  onClick={handleFinishAndReset}
                  className="text-amber-800 font-bold hover:text-amber-950 underline py-1"
                >
                  Finished? Clear Cart & Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
