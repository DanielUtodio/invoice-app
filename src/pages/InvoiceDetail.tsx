// src/pages/InvoiceDetail.tsx
import React from 'react';

// Type definitions for the invoice structure seen in image_0.png
interface InvoiceItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface Invoice {
  id: string;
  status: 'Paid' | 'Pending' | 'Draft';
  description: string;
  senderAddress: string;
  invoiceDate: string;
  paymentDue: string;
  clientName: string;
  clientAddress: string;
  clientEmail: string;
  items: InvoiceItem[];
  totalDue: number;
}

// MOCK DATA based on image_0.png
const mockInvoice: Invoice = {
  id: 'XM9141',
  status: 'Pending',
  description: 'Graphic Design',
  senderAddress: '19 Union Terrace\nLondon\nE1 3EZ\nUnited Kingdom',
  invoiceDate: '21 Aug 2021',
  paymentDue: '20 Sep 2021',
  clientName: 'Alex Grim',
  clientAddress: '84 Church Way\nBradford\nBD1 9PB\nUnited Kingdom',
  clientEmail: 'alexgrim@mail.com',
  items: [
    { name: 'Banner Design', quantity: 1, price: 156.00, total: 156.00 },
    { name: 'Email Design', quantity: 2, price: 200.00, total: 400.00 },
  ],
  totalDue: 556.00,
};

// HELPER: To parse multiline addresses from strings
const AddressBlock: React.FC<{ address: string }> = ({ address }) => {
  return (
    <div className="text-xs text-invoice-text-light leading-5 whitespace-pre-line">
      {address}
    </div>
  );
};

const InvoiceDetail: React.FC = () => {
  const invoice = mockInvoice; // In real app, fetch this data

  return (
    <div className="min-h-screen bg-[#F8F8FB] font-spartan pl-[103px]">
      <main className="max-w-[730px] mx-auto pt-16 px-6">
        
        {/* Back Button */}
        <button className="flex items-center gap-6 mb-8 text-xs font-bold text-gray-900 group">
          <span className="w-2 h-2 border-b-2 border-l-2 border-invoice-purple rotate-45 transform translate-x-1 group-hover:-translate-x-0 transition-transform" />
          Go back
        </button>

        {/* ACTION BAR (image_0.png, top container) */}
        <div className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <p className="text-xs text-invoice-text-light">Status</p>
            {/* Status Badge */}
            <div className="flex items-center gap-2 px-5 py-3 rounded-md bg-invoice-pending-bg">
              <span className="w-2 h-2 rounded-full bg-invoice-pending-text" />
              <p className="text-xs font-bold text-invoice-pending-text">{invoice.status}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="bg-[#F9FAFE] hover:bg-[#DFE3FA] text-[#7E88C3] font-bold px-6 py-4 rounded-full text-xs">Edit</button>
            <button className="bg-[#EC5757] hover:bg-[#FF9797] text-white font-bold px-6 py-4 rounded-full text-xs">Delete</button>
            <button className="bg-invoice-purple hover:bg-invoice-purple-light text-white font-bold px-6 py-4 rounded-full text-xs">Mark as Paid</button>
          </div>
        </div>

        {/* MAIN INVOICE DETAILS CARD (image_0.png, main card) */}
        <div className="bg-white p-12 rounded-lg shadow-sm">
          {/* Row 1: ID and Sender Address */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                <span className="text-invoice-text-light">#</span>{invoice.id}
              </h1>
              <p className="text-sm text-invoice-text-light">{invoice.description}</p>
            </div>
            <div className="text-right">
              <AddressBlock address={invoice.senderAddress} />
            </div>
          </div>

          {/* Row 2: Dates, Client Info, and Client Email */}
          <div className="grid grid-cols-3 gap-8 mb-16">
            {/* Dates */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs text-invoice-text-light mb-3">Invoice Date</p>
                <p className="text-base font-bold text-gray-900">{invoice.invoiceDate}</p>
              </div>
              <div>
                <p className="text-xs text-invoice-text-light mb-3">Payment Due</p>
                <p className="text-base font-bold text-gray-900">{invoice.paymentDue}</p>
              </div>
            </div>
            {/* Client Info */}
            <div>
              <p className="text-xs text-invoice-text-light mb-3">Bill To</p>
              <p className="text-base font-bold text-gray-900 mb-2">{invoice.clientName}</p>
              <AddressBlock address={invoice.clientAddress} />
            </div>
            {/* Client Email */}
            <div>
              <p className="text-xs text-invoice-text-light mb-3">Sent to</p>
              <p className="text-base font-bold text-gray-900">{invoice.clientEmail}</p>
            </div>
          </div>

          {/* THE ITEMS TABLE & GRAND TOTAL SECTION */}
          <div className="rounded-lg overflow-hidden">
            {/* Table Area (Light Gray) */}
            <div className="bg-[#F9FAFE] p-8">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-invoice-text-light text-xs text-left">
                    <th className="pb-8 font-normal">Item Name</th>
                    <th className="pb-8 font-normal text-center">QTY.</th>
                    <th className="pb-8 font-normal text-right">Price</th>
                    <th className="pb-8 font-normal text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr key={index} className="font-bold text-gray-900 last:pb-0">
                      <td className="pb-8">{item.name}</td>
                      <td className="pb-8 text-center text-invoice-text-light">{item.quantity}</td>
                      <td className="pb-8 text-right text-invoice-text-light">£ {item.price.toFixed(2)}</td>
                      <td className="pb-8 text-right">£ {item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Grand Total Area (Dark Gray) */}
            <div className="bg-[#373B53] p-8 text-white flex items-center justify-between">
              <p className="text-xs font-normal">Amount Due</p>
              <p className="text-3xl font-bold">£ {invoice.totalDue.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InvoiceDetail;