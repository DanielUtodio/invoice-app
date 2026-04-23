import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import InvoiceList from "../pages/InvoiceList";
import InvoiceDetail from "../pages/InvoiceDetail";
// import CreateInvoice from "../pages/CreateInvoice";
// import EditInvoice from "../pages/EditInvoice";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <InvoiceList /> },
      { path: "/invoice/:id", element: <InvoiceDetail /> },
    //   { path: "/new", element: <CreateInvoice /> },
    //   { path: "/edit/:id", element: <EditInvoice /> }
    ]
  }
]);