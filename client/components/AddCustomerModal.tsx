import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; type: string }) => void;
}

const organizationTypes = [
  "Technology Partner",
  "Infrastructure Provider", 
  "Analytics Partner",
  "Consulting Partner",
  "Integration Partner",
];

export default function AddCustomerModal({ isOpen, onClose, onSubmit }: AddCustomerModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.type) {
      onSubmit(formData);
      setFormData({ name: "", type: "" });
      onClose();
    }
  };

  const handleTypeSelect = (type: string) => {
    setFormData(prev => ({ ...prev, type }));
    setIsDropdownOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-8 sm:p-10 lg:p-12 w-full max-w-2xl shadow-2xl max-h-screen overflow-y-auto">
        
        <div className="mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            Add New Customer
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            Create a new customer profile to manage contracts and agreements.
          </p>
        </div>

        
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        
          <div className="space-y-3">
            <label className="block text-base sm:text-lg font-semibold text-gray-900">
              Customer Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter organization name"
              className="w-full h-14 sm:h-16 px-5 border border-gray-300 rounded-lg text-base sm:text-lg placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              required
            />
          </div>

        
          <div className="space-y-3">
            <label className="block text-base sm:text-lg font-semibold text-gray-900">
              Customer Organization Type
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full h-14 sm:h-16 px-5 border border-gray-300 rounded-lg text-base sm:text-lg bg-white flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400"
              >
                <span className={formData.type ? "text-gray-900 font-medium" : "text-gray-400"}>
                  {formData.type || "Select type"}
                </span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-gray-400 transition-transform duration-200",
                  isDropdownOpen && "rotate-180"
                )} />
              </button>

              {/* Dropdown */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-20 overflow-hidden">
                  {organizationTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleTypeSelect(type)}
                      className="w-full px-5 py-4 text-left text-base sm:text-lg font-medium text-gray-900 hover:bg-gray-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-6 sm:pt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-300 rounded-lg text-base sm:text-lg font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.name.trim() || !formData.type}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white rounded-lg text-base sm:text-lg font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-600 shadow-lg hover:shadow-xl"
            >
              Create Customer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
