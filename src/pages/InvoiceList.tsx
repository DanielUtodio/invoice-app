import { useState } from "react";
import InvoiceCard from "../components/InvoiceCard";
import InvoiceForm from "../components/InvoiceForm";

const dummyInvoices = [
  {
    id: "RT3080",
    clientName: "Jensen Huang",
    paymentDue: "19 Aug 2021",
    total: 1800.9,
    status: "paid" as const
  },
  {
    id: "XM9141",
    clientName: "Alex Grim",
    paymentDue: "20 Sep 2021",
    total: 556,
    status: "pending" as const
  },
  {
    id: "RG0314",
    clientName: "John Morrison",
    paymentDue: "01 Oct 2021",
    total: 14002.33,
    status: "draft" as const
  }
];

export default function InvoiceList() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const hasInvoices = dummyInvoices.length > 0;

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center mb-8">
        
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-black dark:text-white">
            Invoices
          </h1>
          <p className="text-gray-500 text-sm">
            There are {dummyInvoices.length} total invoices
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          
          {/* Filter */}
          <button className="text-sm font-medium text-black dark:text-white">
            Filter by status
          </button>

          {/* New Invoice */}
          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-purple-700 transition"
          >
            <span className="bg-white text-purple-600 rounded-full px-2 font-bold">
              +
            </span>
            <span className="hidden md:inline">New Invoice</span>
            <span className="md:hidden">New</span>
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
          <img src="" alt="Empty mailbox illustration" className="w-[242px] mb-16" />
          <h2 className="text-2xl font-bold text-gray-900 mb-6">There is nothing here</h2>
          <p className="text-sm text-invoice-text-light max-w-[220px]">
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