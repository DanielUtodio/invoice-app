import { useState } from "react";
import InvoiceCard from "../components/InvoiceCard";
import InvoiceForm from "../components/InvoiceForm";
import FilterDropdown from "../components/FilterDropdown";

const dummyInvoices = [
  { id: "RT3080", clientName: "Jensen Huang", paymentDue: "19 Aug 2021", total: 1800.9, status: "paid" as const },
  { id: "XM9141", clientName: "Alex Grim", paymentDue: "20 Sep 2021", total: 556, status: "pending" as const },
  { id: "RG0314", clientName: "John Morrison", paymentDue: "01 Oct 2021", total: 14002.33, status: "draft" as const }
];

export default function InvoiceList() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const hasInvoices = dummyInvoices.length > 0;

  return (
    <div className="transition-colors duration-300">
      
      {/* Header - Responsive text and spacing */}
      <div className="flex justify-between items-center mb-8 md:mb-14">
        <div>
          <h1 className="text-xl md:text-3xl font-bold text-black dark:text-white">
            Invoices
          </h1>
          <p className="text-gray-500 dark:text-[#DFE3FA] text-xs">
            {/* hidden md:inline hides extra text on mobile to save space */}
            <span className="hidden md:inline">There are </span>
            {dummyInvoices.length} 
            <span className="hidden md:inline"> total</span> invoices
          </p>
        </div>

        <div className="flex items-center gap-4 md:gap-10">
          <FilterDropdown />
          
          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="bg-purple-600 text-white p-1.5 md:p-2 md:pr-4 rounded-full flex items-center gap-2 md:gap-4 hover:bg-purple-500 transition shadow-sm"
          >
            <span className="bg-white text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg">
              +
            </span>
            {/* hidden md:inline lets button shrink on mobile */}
            <span className="hidden md:inline font-bold text-sm">New Invoice</span>
            <span className="md:hidden font-bold text-sm pr-2">New</span>
          </button>
        </div>
      </div>

      {/* Content */}
      {hasInvoices ? (
        <div className="flex flex-col gap-4">
          {dummyInvoices.map((inv) => (
            <InvoiceCard key={inv.id} invoice={inv} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center pt-16">
          <img src="/illustration-empty.svg" alt="Empty" className="w-[193px] md:w-[242px] mb-16" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            There is nothing here
          </h2>
          <p className="text-sm text-gray-400 dark:text-[#DFE3FA] max-w-[220px]">
            Create an invoice by clicking the <span className='font-bold'>New Invoice</span> button and get started
          </p>
        </div>
      )}

      <InvoiceForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />
    </div>
  );
}