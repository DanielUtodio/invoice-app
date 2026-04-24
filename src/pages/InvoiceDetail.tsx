import React, { useState } from 'react';
import { useAppSelector } from '../features/theme/themeslice';
import DeleteModal from '../components/DeleteModal';
import { useNavigate } from 'react-router-dom';

const AddressBlock: React.FC<{ address: string; className?: string }> = ({ address, className }) => {
  return (
    <div className={`text-xs text-invoice-text-light dark:text-[#888EB0] leading-5 whitespace-pre-line ${className}`}>
      {address}
    </div>
  );
};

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

const InvoiceDetail: React.FC = () => {
  const navigate = useNavigate();
  const themeMode = useAppSelector((state) => state.theme.mode);
  const invoice = mockInvoice; 
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    // MODIFIED: Changed fixed pl-[103px] to lg:pl-[103px] so mobile isn't pushed to the right
    <div className={`min-h-screen ${themeMode === 'dark' ? 'bg-[#121419]' : 'bg-[#F8F8FB]'} font-spartan lg:pl-[103px] pb-24 md:pb-12 transition-all`}>
      {/* MODIFIED: Adjusted pt-16 to pt-8 on mobile to fit below the top bar */}
      <main className="max-w-[730px] mx-auto pt-8 md:pt-16 px-6">
        
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className={`flex items-center gap-6 mb-8 text-xs font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} group`}>
          <span className="w-2 h-2 border-b-2 border-l-2 border-invoice-purple rotate-45 transform translate-x-1 group-hover:-translate-x-0 transition-transform" />
          Go back
        </button>

        {/* ACTION BAR */}
        <div className={`${themeMode === 'dark' ? 'bg-[#1E2139]' : 'bg-white'} p-6 rounded-lg shadow-sm flex items-center justify-between mb-6`}>
          <div className="flex items-center justify-between w-full md:w-auto md:gap-4">
            <p className="text-xs text-invoice-text-light dark:text-[#888EB0]">Status</p>
            <div className="flex items-center gap-2 px-5 py-3 rounded-md bg-invoice-pending-bg">
              <span className="w-2 h-2 rounded-full bg-invoice-pending-text" />
              <p className="text-xs font-bold text-invoice-pending-text">{invoice.status}</p>
            </div>
          </div>
          
          {/* MODIFIED: Hidden on mobile, flex on desktop */}
          <div className="hidden md:flex items-center gap-2">
            <button className={`${themeMode === 'dark' ? 'bg-[#252945] text-[#888EB0] hover:bg-[#333B52]' : 'bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA]'} font-bold px-6 py-4 rounded-full text-xs`}>Edit</button>
            <button onClick={()=> setIsDeleteOpen(true)} className="bg-[#EC5757] hover:bg-[#FF9797] text-white font-bold px-6 py-4 rounded-full text-xs">Delete</button>
            <button className="bg-invoice-purple hover:bg-invoice-purple-light text-white font-bold px-6 py-4 rounded-full text-xs">Mark as Paid</button>
          </div>
        </div>

        {/* MAIN INVOICE DETAILS CARD */}
        <div className={`${themeMode === 'dark' ? 'bg-[#1E2139]' : 'bg-white'} p-6 md:p-12 rounded-lg shadow-sm`}>
          {/* Row 1: ID and Sender Address */}
          {/* MODIFIED: Changed flex to flex-col on mobile, md:flex-row on desktop */}
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 md:mb-12 gap-8">
            <div>
              <h1 className={`text-xl md:text-2xl font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} mb-1`}>
                <span className="text-invoice-text-light">#</span>{invoice.id}
              </h1>
              <p className="text-sm text-invoice-text-light dark:text-[#888EB0]">{invoice.description}</p>
            </div>
            <div className="md:text-right">
              <AddressBlock address={invoice.senderAddress} />
            </div>
          </div>

          {/* Row 2: Dates, Client Info, and Client Email */}
          {/* MODIFIED: grid-cols-2 for mobile, grid-cols-3 for desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4 mb-12 md:mb-16">
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs text-invoice-text-light dark:text-[#888EB0] mb-3">Invoice Date</p>
                <p className={`text-sm md:text-base font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{invoice.invoiceDate}</p>
              </div>
              <div>
                <p className="text-xs text-invoice-text-light dark:text-[#888EB0] mb-3">Payment Due</p>
                <p className={`text-sm md:text-base font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>{invoice.paymentDue}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-invoice-text-light dark:text-[#888EB0] mb-3">Bill To</p>
              <p className={`text-sm md:text-base font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} mb-2`}>{invoice.clientName}</p>
              <AddressBlock address={invoice.clientAddress} />
            </div>
            {/* Sent to: Full width on mobile, normal grid on desktop */}
            <div className="col-span-2 md:col-span-1">
              <p className="text-xs text-invoice-text-light dark:text-[#888EB0] mb-3">Sent to</p>
              <p className={`text-sm md:text-base font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} break-all`}>{invoice.clientEmail}</p>
            </div>
          </div>

          {/* THE ITEMS TABLE */}
          <div className="rounded-lg overflow-hidden">
            <div className={`${themeMode === 'dark' ? 'bg-[#252945]' : 'bg-[#F9FAFE]'} p-6 md:p-8`}>
              <table className="w-full text-sm">
                {/* MODIFIED: Hidden header on mobile */}
                <thead className="hidden md:table-header-group">
                  <tr className="text-invoice-text-light dark:text-[#888EB0] text-xs text-left">
                    <th className="pb-8 font-normal">Item Name</th>
                    <th className="pb-8 font-normal text-center">QTY.</th>
                    <th className="pb-8 font-normal text-right">Price</th>
                    <th className="pb-8 font-normal text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, index) => (
                    <tr key={index} className={`font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} flex md:table-row items-center justify-between md:justify-start mb-6 md:mb-0 last:mb-0`}>
                      <td className="md:pb-8 flex flex-col md:table-cell">
                        {item.name}
                        {/* Mobile-only item info */}
                        <span className="md:hidden text-invoice-text-light dark:text-[#888EB0] mt-2">
                          {item.quantity} x £ {item.price.toFixed(2)}
                        </span>
                      </td>
                      <td className={`hidden md:table-cell pb-8 text-center ${themeMode === 'dark' ? 'text-[#888EB0]' : 'text-invoice-text-light'}`}>{item.quantity}</td>
                      <td className={`hidden md:table-cell pb-8 text-right ${themeMode === 'dark' ? 'text-[#888EB0]' : 'text-invoice-text-light'}`}>£ {item.price.toFixed(2)}</td>
                      <td className="md:pb-8 text-right">£ {item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={`${themeMode === 'dark' ? 'bg-[#0C0E16]' : 'bg-[#373B53]'} p-6 md:p-8 text-white flex items-center justify-between`}>
              <p className="text-xs font-normal">Amount Due</p>
              <p className="text-2xl md:text-3xl font-bold">£ {invoice.totalDue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* MODIFIED: Mobile-only Footer Actions (Fixed at bottom) */}
        <div className={`md:hidden fixed bottom-0 left-0 w-full p-6 flex items-center justify-center gap-2 z-40 ${themeMode === 'dark' ? 'bg-[#1E2139]' : 'bg-white'}`}>
            <button className={`${themeMode === 'dark' ? 'bg-[#252945] text-[#888EB0]' : 'bg-[#F9FAFE] text-[#7E88C3]'} font-bold px-6 py-4 rounded-full text-xs flex-1`}>Edit</button>
            <button onClick={()=> setIsDeleteOpen(true)} className="bg-[#EC5757] text-white font-bold px-6 py-4 rounded-full text-xs flex-1">Delete</button>
            <button className="bg-invoice-purple text-white font-bold px-6 py-4 rounded-full text-xs flex-1">Mark as Paid</button>
        </div>

        {isDeleteOpen && (
          <DeleteModal 
            isOpen={isDeleteOpen}
            onClose={() => setIsDeleteOpen(false)}
            invoiceId={invoice.id}
          />
        )}
      </main>
    </div>
  );
};

export default InvoiceDetail;
