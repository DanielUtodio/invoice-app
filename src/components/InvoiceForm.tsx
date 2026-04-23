// src/components/InvoiceForm.tsx
import React from 'react';

interface InvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any; // Pass invoice data if editing, null if creating
}

const InputField = ({ label, value, type = "text", className = "" }: any) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label className="text-xs text-invoice-text-light font-medium">{label}</label>
    <input 
      type={type}
      defaultValue={value}
      className="border border-[#DFE3FA] rounded-md p-4 text-sm font-bold text-gray-900 focus:outline-none focus:border-invoice-purple"
    />
  </div>
);

const InvoiceForm: React.FC<InvoiceFormProps> = ({ isOpen, onClose, initialData }) => {
  if (!isOpen) return null;

  const isEdit = !!initialData;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Semi-transparent Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={onClose} 
      />

      {/* Form Panel */}
      <div className="relative w-full max-w-[719px] bg-white h-screen overflow-y-auto rounded-r-[20px] ml-[103px] p-14 animate-slide-in">
        <h2 className="text-2xl font-bold text-gray-900 mb-12">
          {isEdit ? (
            <>Edit <span className="text-invoice-text-light">#</span>{initialData.id}</>
          ) : (
            'New Invoice'
          )}
        </h2>

        <form className="space-y-12">
          {/* Bill From Section */}
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-invoice-purple">Bill From</h3>
            <InputField label="Street Address" value={initialData?.senderAddress?.street} />
            <div className="grid grid-cols-3 gap-6">
              <InputField label="City" value={initialData?.senderAddress?.city} />
              <InputField label="Post Code" value={initialData?.senderAddress?.postCode} />
              <InputField label="Country" value={initialData?.senderAddress?.country} />
            </div>
          </section>

          {/* Bill To Section */}
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-invoice-purple">Bill To</h3>
            <InputField label="Client's Name" value={initialData?.clientName} />
            <InputField label="Client's Email" value={initialData?.clientEmail} />
            <InputField label="Street Address" value={initialData?.clientAddress?.street} />
            <div className="grid grid-cols-3 gap-6">
              <InputField label="City" value={initialData?.clientAddress?.city} />
              <InputField label="Post Code" value={initialData?.clientAddress?.postCode} />
              <InputField label="Country" value={initialData?.clientAddress?.country} />
            </div>
          </section>

          {/* Date and Terms Section */}
          <div className="grid grid-cols-2 gap-6">
            <InputField label="Invoice Date" type="date" value={initialData?.invoiceDate} />
            <div className="flex flex-col gap-2">
               <label className="text-xs text-invoice-text-light font-medium">Payment Terms</label>
               <select className="border border-[#DFE3FA] rounded-md p-4 text-sm font-bold text-gray-900 appearance-none bg-white">
                  <option>Net 30 Days</option>
                  <option>Net 14 Days</option>
               </select>
            </div>
          </div>
          <InputField label="Project Description" value={initialData?.description} />

          {/* Item List Section */}
          <section>
            <h3 className="text-lg font-bold text-[#777F98] mb-4">Item List</h3>
            <div className="space-y-4">
               {/* Item Header (Optional for desktop) */}
               <div className="grid grid-cols-[2.5fr_1fr_1.5fr_1fr_auto] gap-4 text-xs text-invoice-text-light">
                  <p>Item Name</p>
                  <p>Qty.</p>
                  <p>Price</p>
                  <p>Total</p>
                  <div className="w-4" />
               </div>

               {/* Mock Item Row */}
               <div className="grid grid-cols-[2.5fr_1fr_1.5fr_1fr_auto] gap-4 items-center">
                  <input className="border border-[#DFE3FA] rounded-md p-4 text-sm font-bold w-full" defaultValue="Banner Design" />
                  <input className="border border-[#DFE3FA] rounded-md p-4 text-sm font-bold w-full text-center" defaultValue="1" />
                  <input className="border border-[#DFE3FA] rounded-md p-4 text-sm font-bold w-full" defaultValue="156.00" />
                  <p className="text-sm font-bold text-invoice-text-light">156.00</p>
                  <button className="text-[#888EB0] hover:text-red-500 transition-colors">
                    <svg width="13" height="16" viewBox="0 0 13 16" fill="currentColor"><path d="M11.583 3.556v10.667c0 .896-.728 1.623-1.623 1.623H3.04c-.895 0-1.623-.727-1.623-1.623V3.556h10.166zm-1.016-3.556l1.016 1.016H13V3.11H0V1.016h2.417L3.433 0h6.134z"/></svg>
                  </button>
               </div>

               <button type="button" className="w-full bg-[#F9FAFE] text-invoice-text-light font-bold py-4 rounded-full mt-4 hover:bg-[#DFE3FA] transition-colors">
                 + Add New Item
               </button>
            </div>
          </section>

          {/* Sticky/Bottom Footer Buttons */}
          <div className="pt-12 flex justify-between items-center bg-white sticky bottom-0 pb-8">
            <button 
                type="button" 
                onClick={onClose}
                className="bg-[#F9FAFE] text-[#7E88C3] font-bold px-6 py-4 rounded-full text-sm"
            >
              {isEdit ? 'Cancel' : 'Discard'}
            </button>
            <div className="flex gap-2">
              {!isEdit && (
                <button type="button" className="bg-[#373B53] text-[#888EB0] font-bold px-6 py-4 rounded-full text-sm hover:bg-[#0C0E16]">
                  Save as Draft
                </button>
              )}
              <button type="submit" className="bg-invoice-purple text-white font-bold px-6 py-4 rounded-full text-sm hover:bg-invoice-purple-light">
                {isEdit ? 'Save Changes' : 'Save & Send'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceForm;