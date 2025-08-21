import Sidebar from "@/components/Sidebar";

export default function UserManagement() {
  return (
    <div className="min-h-screen bg-gray-50">
   
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      
      <div className="lg:ml-[378px] p-4 sm:p-6 lg:p-8 transition-all duration-300">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">User Management</h1>
          <div className="bg-white rounded-lg p-4 sm:p-6 lg:p-8 shadow-sm border border-gray-100">
            <p className="text-base sm:text-lg text-gray-600">
              This is a placeholder for the User Management page. Continue prompting to add content to this page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
