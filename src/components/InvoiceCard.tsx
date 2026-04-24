import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

type Status = "paid" | "pending" | "draft";

interface Invoice {
  id: string;
  clientName: string;
  paymentDue: string;
  total: number;
  status: Status;
}

interface Props {
  invoice: Invoice;
}

export default function InvoiceCard({ invoice }: Props) {
  return (
    <Link to={`/invoice/${invoice.id}`}>
      <div className="bg-white dark:bg-[#1E2139] rounded-lg px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between shadow hover:border hover:border-purple-500 transition cursor-pointer">
        
        {/* Left side */}
        <div className="flex justify-between md:items-center md:gap-6 w-full md:w-auto">
          <p className="font-bold text-black dark:text-white">
            <span className="text-gray-400">#</span>
            {invoice.id}
          </p>

          <p className="text-sm text-gray-500">
            Due {invoice.paymentDue}
          </p>

          <p className="hidden md:block text-gray-500">
            {invoice.clientName}
          </p>
        </div>

        {/* Right side */}
        <div className="flex justify-between items-center md:gap-8 w-full md:w-auto">
          
          {/* Client name (mobile only) */}
          <p className="md:hidden text-gray-500">
            {invoice.clientName}
          </p>

          {/* Amount */}
          <p className="font-bold text-black dark:text-white">
            £ {invoice.total.toFixed(2)}
          </p>

          {/* Status */}
          <StatusBadge status={invoice.status} />

          {/* Arrow */}
          <span className="hidden md:block text-purple-500 font-bold">
            &gt;
          </span>
        </div>
      </div>
    </Link>
  );
}

{/* <div className="bg-white dark:bg-dark-bg-paper transition-colors duration-300 p-6 rounded-lg shadow-sm">
  <h3 className="text-gray-900 dark:text-white font-bold">
    <span className="text-invoice-text-light">#</span>RT3080
  </h3>
  <p className="text-invoice-text-light dark:text-dark-text-white">
    Jensen Huang
  </p>
</div> */}