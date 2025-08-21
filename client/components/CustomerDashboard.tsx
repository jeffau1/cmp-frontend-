import { useState } from "react";
import { Search, Plus, FileText, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface Customer {
  id: string;
  name: string;
  type: string;
  documents: number;
  lastUpdated: string;
  avatar: string;
}

interface CustomerDashboardProps {
  onAddCustomer: () => void;
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "TechCorp Solutions",
    type: "Technology Partner",
    documents: 12,
    lastUpdated: "2025-05-18",
    avatar: "https://images.pexels.com/photos/17483848/pexels-photo-17483848.png",
  },
  {
    id: "2",
    name: "CloudVault Inc",
    type: "Infrastructure Provider",
    documents: 8,
    lastUpdated: "2025-05-23",
    avatar: "https://images.pexels.com/photos/18964511/pexels-photo-18964511.jpeg",
  },
  {
    id: "3",
    name: "DataFlow Systems",
    type: "Analytics Partner",
    documents: 15,
    lastUpdated: "2025-06-31",
    avatar: "https://images.pexels.com/photos/18069161/pexels-photo-18069161.png",
  },
];

export default function CustomerDashboard({ onAddCustomer }: CustomerDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = mockCustomers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-fifthlab-accent/50 p-4 sm:p-6 lg:p-8 xl:p-12">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">CUSTOMERS</h1>
          <p className="text-base sm:text-lg font-semibold text-gray-500">
            Manage contracts and agreements for your partner customers
          </p>
        </div>

        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          
          <div className="relative flex-1">
            <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" />
            </div>
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 sm:h-16 lg:h-18 pl-12 sm:pl-14 pr-4 sm:pr-6 rounded-lg bg-white border border-gray-200 shadow-sm text-base sm:text-lg font-semibold text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

        
          <button
            onClick={onAddCustomer}
            className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-500/50 to-blue-700/75 text-white rounded-lg font-semibold text-base sm:text-lg hover:from-blue-600/50 hover:to-blue-800/75 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="hidden sm:inline">Add Customer</span>
          </button>
        </div>

       
        <div className="space-y-4 sm:space-y-6">
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="bg-white rounded-lg p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                
                <div className="flex items-center gap-4 sm:gap-6 flex-1 min-w-0">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-17 lg:h-17 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                    <img
                      src={customer.avatar}
                      alt={customer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                      {customer.name}
                    </h3>
                    <p className="text-sm sm:text-base lg:text-lg font-semibold text-gray-500">
                      {customer.type}
                    </p>
                  </div>
                </div>

             
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                
                  <div className="flex items-center gap-2 sm:gap-3 text-gray-900">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-600" />
                    <span className="text-sm sm:text-base lg:text-lg font-semibold">
                      {customer.documents} documents
                    </span>
                  </div>

             
                  <div className="flex items-center gap-2 sm:gap-3 text-gray-900">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-600" />
                    <span className="text-sm sm:text-base lg:text-lg font-semibold">
                      {customer.lastUpdated}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

       
        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">
              No customers found matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
