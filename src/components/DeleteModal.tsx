import React, { useEffect } from 'react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
//   onConfirm: () => void;
  invoiceId: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ isOpen, onClose, 
    // onConfirm, 
    invoiceId }) => {
  // Lock background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      {/* Backdrop - sits above the form and sidebar content */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="relative bg-white dark:bg-[#1E2139] w-full max-w-[480px] p-8 md:p-12 rounded-lg shadow-2xl animate-in fade-in zoom-in duration-200">
        <h2 className="text-2xl font-bold text-[#0C0E16] dark:text-white mb-3">
          Confirm Deletion
        </h2>
        
        <p className="text-sm text-[#888EB0] dark:text-[#DFE3FA] leading-6 mb-8">
          Are you sure you want to delete invoice <span className="font-bold">#{invoiceId}</span>? 
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-2">
          {/* Cancel Button */}
          <button 
            onClick={onClose}
            className="bg-[#F9FAFE] dark:bg-[#252945] text-[#7E88C3] dark:text-[#DFE3FA] font-bold px-6 py-4 rounded-full text-xs hover:bg-[#DFE3FA] dark:hover:bg-white dark:hover:text-[#7E88C3] transition-colors"
          >
            Cancel
          </button>
          
          {/* Delete Button */}
          <button 
            // onClick={onConfirm}
            className="bg-[#EC5757] hover:bg-[#FF9797] text-white font-bold px-6 py-4 rounded-full text-xs transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;