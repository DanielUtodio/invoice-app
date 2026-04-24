import React from 'react';
import { useAppSelector } from '../features/theme/themeslice';

interface InvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any; 
}

const InputField = ({ label, value, type = "text", className = "" }: any) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label className="text-xs text-invoice-text-light dark:text-[#888EB0] font-medium">{label}</label>
    <input 
      type={type}
      defaultValue={value}
      className="border border-[#DFE3FA] dark:border-[#252945] rounded-md p-4 text-sm font-bold text-gray-900 dark:text-white dark:bg-[#1E2139] focus:outline-none focus:border-invoice-purple w-full transition-colors"
    />
  </div>
);

const InvoiceForm: React.FC<InvoiceFormProps> = ({ isOpen, onClose, initialData }) => {
  if (!isOpen) return null;

  const themeMode = useAppSelector((state) => state.theme.mode);
  const isEdit = !!initialData;

  return (
    <div className="fixed inset-0 z-[150] flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={onClose} 
      />

      {/* Form Panel */}
      {/* MODIFIED: Removed fixed ml-[103px] -> Added lg:ml-[103px]. 
          Changed p-14 to p-6 md:p-14 for mobile breathing room.
          Added mt-[72px] lg:mt-0 to sit below mobile sidebar. */}
      <div className={`relative w-full max-w-[719px] ${themeMode === 'dark' ? 'bg-[#141625]' : 'bg-white'} h-full overflow-y-auto lg:rounded-r-[20px] lg:ml-[103px] mt-[72px] md:mt-[80px] lg:mt-0 p-6 md:p-14 animate-slide-in`}>
        
        {/* Mobile "Go Back" - Optional but helpful for UX */}
        <button onClick={onClose} className="lg:hidden flex items-center gap-4 mb-6 text-xs font-bold text-gray-900 dark:text-white transition-all">
           <span className="w-2 h-2 border-b-2 border-l-2 border-invoice-purple rotate-45" />
           Go back
        </button>

        <h2 className={`text-2xl font-bold ${themeMode === 'dark' ? 'text-white' : 'text-gray-900'} mb-12`}>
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
            {/* MODIFIED: grid-cols-2 on mobile, grid-cols-3 on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <InputField label="City" value={initialData?.senderAddress?.city} />
              <InputField label="Post Code" value={initialData?.senderAddress?.postCode} />
              <InputField label="Country" value={initialData?.senderAddress?.country} className="col-span-2 md:col-span-1" />
            </div>
          </section>

          {/* Bill To Section */}
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-invoice-purple">Bill To</h3>
            <InputField label="Client's Name" value={initialData?.clientName} />
            <InputField label="Client's Email" value={initialData?.clientEmail} />
            <InputField label="Street Address" value={initialData?.clientAddress?.street} />
            {/* MODIFIED: grid-cols-2 on mobile, grid-cols-3 on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <InputField label="City" value={initialData?.clientAddress?.city} />
              <InputField label="Post Code" value={initialData?.clientAddress?.postCode} />
              <InputField label="Country" value={initialData?.clientAddress?.country} className="col-span-2 md:col-span-1" />
            </div>
          </section>

          {/* Date and Terms Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Invoice Date" type="date" value={initialData?.invoiceDate} />
            <div className="flex flex-col gap-2">
               <label className="text-xs text-invoice-text-light dark:text-[#888EB0] font-medium">Payment Terms</label>
               <select className={`border border-[#DFE3FA] dark:border-[#252945] rounded-md p-4 text-sm font-bold text-gray-900 dark:text-white appearance-none ${themeMode === 'dark' ? 'bg-[#1E2139]' : 'bg-white'}`}>
                  <option>Net 30 Days</option>
                  <option>Net 14 Days</option>
               </select>
            </div>
          </div>
          <InputField label="Project Description" value={initialData?.description} />

          {/* Item List Section */}
          <section>
            <h3 className="text-lg font-bold text-[#777F98] dark:text-[#888EB0] mb-4">Item List</h3>
            <div className="space-y-12 md:space-y-4">
               {/* Item Header - Hidden on mobile */}
               <div className="hidden md:grid grid-cols-[2.5fr_1fr_1.5fr_1fr_auto] gap-4 text-xs text-invoice-text-light dark:text-[#888EB0]">
                  <p>Item Name</p>
                  <p>Qty.</p>
                  <p>Price</p>
                  <p>Total</p>
                  <div className="w-4" />
               </div>

               {/* Mock Item Row - MODIFIED: grid-cols-1/3 on mobile to handle width */}
               <div className="grid grid-cols-3 md:grid-cols-[2.5fr_1fr_1.5fr_1fr_auto] gap-4 items-end md:items-center">
                  <div className="col-span-3 md:col-span-1">
                    <label className="md:hidden text-xs text-invoice-text-light dark:text-[#888EB0] mb-2 block">Item Name</label>
                    <input className="border border-[#DFE3FA] dark:border-[#252945] dark:bg-[#1E2139] dark:text-white rounded-md p-4 text-sm font-bold w-full" defaultValue="Banner Design" />
                  </div>
                  
                  <div>
                    <label className="md:hidden text-xs text-invoice-text-light dark:text-[#888EB0] mb-2 block">Qty.</label>
                    <input className="border border-[#DFE3FA] dark:border-[#252945] dark:bg-[#1E2139] dark:text-white rounded-md p-4 text-sm font-bold w-full text-center" defaultValue="1" />
                  </div>

                  <div>
                    <label className="md:hidden text-xs text-invoice-text-light dark:text-[#888EB0] mb-2 block">Price</label>
                    <input className="border border-[#DFE3FA] dark:border-[#252945] dark:bg-[#1E2139] dark:text-white rounded-md p-4 text-sm font-bold w-full" defaultValue="156.00" />
                  </div>

                  <div>
                    <label className="md:hidden text-xs text-invoice-text-light dark:text-[#888EB0] mb-2 block">Total</label>
                    <p className="text-sm font-bold text-invoice-text-light dark:text-[#888EB0] p-4 md:p-0">156.00</p>
                  </div>

                  <div className="flex justify-end pb-4 md:pb-0">
                    <button className="text-[#888EB0] hover:text-red-500 transition-colors">
                      <svg width="13" height="16" viewBox="0 0 13 16" fill="currentColor"><path d="M11.583 3.556v10.667c0 .896-.728 1.623-1.623 1.623H3.04c-.895 0-1.623-.727-1.623-1.623V3.556h10.166zm-1.016-3.556l1.016 1.016H13V3.11H0V1.016h2.417L3.433 0h6.134z"/></svg>
                    </button>
                  </div>
               </div>

               <button type="button" className={`w-full ${themeMode === 'dark' ? 'bg-[#252945] text-[#888EB0] hover:bg-[#333B52]' : 'bg-[#F9FAFE] text-invoice-text-light hover:bg-[#DFE3FA]'} font-bold py-4 rounded-full mt-4 transition-colors`}>
                 + Add New Item
               </button>
            </div>
          </section>

          {/* Footer Buttons */}
          {/* MODIFIED: Fixed responsive gap and padding */}
          <div className={`pt-12 flex justify-between items-center gap-2 ${themeMode === 'dark' ? 'bg-[#141625]' : 'bg-white'} sticky bottom-0 pb-8`}>
            <button 
                type="button" 
                onClick={onClose}
                className={`font-bold px-4 md:px-6 py-4 rounded-full text-xs md:text-sm ${themeMode === 'dark' ? 'bg-[#252945] text-[#888EB0] hover:bg-[#333B52]' : 'bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA]'}`}
            >
              {isEdit ? 'Cancel' : 'Discard'}
            </button>
            <div className="flex gap-2">
              {!isEdit && (
                <button type="button" className={`font-bold px-4 md:px-6 py-4 rounded-full text-xs md:text-sm ${themeMode === 'dark' ? 'bg-[#373B53] text-[#DFE3FA] hover:bg-[#0C0E16]' : 'bg-[#373B53] text-[#888EB0] hover:bg-[#0C0E16]'}`}>
                  Save as Draft
                </button>
              )}
              <button type="submit" className="bg-invoice-purple text-white font-bold px-4 md:px-6 py-4 rounded-full text-xs md:text-sm hover:bg-invoice-purple-light transition-colors">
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