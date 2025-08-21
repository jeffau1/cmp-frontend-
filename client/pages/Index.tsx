import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import CustomerDashboard from "@/components/CustomerDashboard";
import AddCustomerModal from "@/components/AddCustomerModal";

export default function Index() {
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false);

  const handleAddCustomer = () => {
    setIsAddCustomerModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddCustomerModalOpen(false);
  };

  const handleSubmitCustomer = (data: { name: string; type: string }) => {
    console.log("New customer:", data);
    
    setIsAddCustomerModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="hidden lg:block">
        <Sidebar />
      </div>

     
      <div className="lg:ml-[378px] transition-all duration-300">
        <CustomerDashboard onAddCustomer={handleAddCustomer} />
      </div>

      
      <AddCustomerModal
        isOpen={isAddCustomerModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitCustomer}
      />
    </div>
  );
}
