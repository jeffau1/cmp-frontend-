import { Search, Plus } from "lucide-react";
import Layout from "@/components/Layout";
import CustomerCard from "@/components/CustomerCard";

export default function Index() {
  const customers = [
    {
      name: "TechCorp Solutions",
      type: "Technology Partner",
      documents: 12,
      date: "2025-05-18"
    },
    {
      name: "CloudVault Inc",
      type: "Infrastructure Provider", 
      documents: 8,
      date: "2025-05-23"
    },
    {
      name: "DataFlow Systems",
      type: "Analytics Partner",
      documents: 15,
      date: "2025-06-31"
    }
  ];

  return (
    <Layout>
      <div className="flex justify-center min-h-screen py-16">
        <div className="w-[1061px] bg-white shadow-[0_4px_7px_rgba(0,0,0,0.25)] min-h-full">
          <div className="px-12 py-16 space-y-16">
          
            <div className="space-y-6">
              <h1 className="text-[#1E1E1E] text-[40px] font-bold">CUSTOMERS</h1>
              <p className="text-[#1E1E1E]/50 text-xl font-semibold">
                Manage contracts and agreements for your partner customers
              </p>
            </div>

           
            <div className="flex gap-6">
             
              <div className="flex-1 bg-white rounded-[10px] shadow-[0_0_4px_rgba(0,0,0,0.25)] p-4">
                <div className="flex items-center gap-2">
                  <Search className="w-7 h-7 text-[#1E1E1E]/15" />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="flex-1 text-xl font-semibold text-[#1E1E1E]/50 bg-transparent border-none outline-none placeholder:text-[#1E1E1E]/50"
                  />
                </div>
              </div>

            
              <button className="bg-gradient-to-r from-[rgba(6,8,196,0.5)] to-[rgba(3,4,94,0.75)] rounded-[10px] px-6 py-4 flex items-center gap-3 text-white hover:opacity-90 transition-opacity">
                <div className="w-10 h-10 bg-[#D9D9D9] rounded flex items-center justify-center">
                  <Plus className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-semibold">Add Customer</span>
              </button>
            </div>

            
            <div className="space-y-8">
              {customers.map((customer, index) => (
                <CustomerCard
                  key={index}
                  name={customer.name}
                  type={customer.type}
                  documents={customer.documents}
                  date={customer.date}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
