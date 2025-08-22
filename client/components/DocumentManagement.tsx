import { ArrowLeft, Upload } from "lucide-react";
import { DocumentCard } from "./DocumentCard";
import { Sidebar } from "./Sidebar";

const documents = [
  {
    id: 1,
    title: "Master Service Agreement 2025",
    badge: { text: "SLA", type: "sla" as const },
    uploadDate: "2025-05-18",
    fileSize: "2.4 MB"
  },
  {
    id: 2,
    title: "Data Processing SOW",
    badge: { text: "SOW", type: "sow" as const },
    uploadDate: "2025-04-19",
    fileSize: "1.8 MB"
  },
  {
    id: 3,
    title: "Co-location Terms Q1",
    badge: { text: "Co-location", type: "co-location" as const },
    uploadDate: "2025-01-05",
    fileSize: "3.2 MB"
  },
  {
    id: 4,
    title: "Security Compliance NDA",
    badge: { text: "NDA", type: "nda" as const },
    uploadDate: "2025-12-31",
    fileSize: "1.8 MB"
  },
  {
    id: 5,
    title: "Analytics Platform JAR",
    badge: { text: "Other", type: "other" as const },
    uploadDate: "2025-12-31",
    fileSize: "1.8 MB"
  }
];

export function DocumentManagement() {
  const handleDownload = (documentId: number) => {
    console.log(`Downloading document ${documentId}`);
  };

  return (
    <div className="min-h-screen document-bg flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex justify-center items-center px-4 lg:px-0">
        <div className="w-full max-w-[1061px] bg-white shadow-lg relative">
          {/* Back Button */}
          <div className="absolute left-0 top-16 -translate-x-full mr-8 hidden lg:block">
            <button className="document-card flex items-center gap-3 px-6 py-4">
              <ArrowLeft className="w-7 h-7 text-[#1C1B1F]" />
              <span className="text-[#1E1E1E] text-xl font-semibold">Back</span>
            </button>
          </div>

          {/* Mobile Back Button */}
          <div className="lg:hidden p-6 border-b">
            <button className="flex items-center gap-3">
              <ArrowLeft className="w-6 h-6 text-[#1C1B1F]" />
              <span className="text-[#1E1E1E] text-lg font-semibold">Back</span>
            </button>
          </div>

          {/* Company Profile Section */}
          <div className="px-6 lg:px-16 pt-12 lg:pt-[202px] pb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">
              <div className="w-24 h-24 lg:w-[116px] lg:h-[116px] rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop&crop=center" 
                  alt="TechCorp Solutions"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h1 className="text-[#1E1E1E] text-2xl lg:text-[40px] font-bold leading-normal">
                  TechCorp Solutions
                </h1>
                <p className="text-[#1E1E1E]/50 text-lg lg:text-xl font-semibold">
                  Technology Partner
                </p>
                <div className="flex items-center gap-2 text-[#1E1E1E]/50 text-lg lg:text-xl font-semibold">
                  <span>12 documments</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1E1E1E]/50"></div>
                  <span>Last updated 2025-05-18</span>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="px-6 lg:px-16 pb-16">
            <div className="flex flex-col gap-12">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                <h2 className="text-[#1E1E1E] text-2xl lg:text-[32px] font-bold">
                  Documents
                </h2>
                <button className="upload-button flex items-center justify-center gap-2 px-6 lg:px-8 py-4 rounded-lg w-full lg:w-auto">
                  <Upload className="w-7 h-7 text-white" />
                  <span className="text-white text-lg lg:text-xl font-semibold">Upload Document</span>
                </button>
              </div>

              {/* Document Cards */}
              <div className="flex flex-col gap-8">
                {documents.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    title={doc.title}
                    badge={doc.badge}
                    uploadDate={doc.uploadDate}
                    fileSize={doc.fileSize}
                    onDownload={() => handleDownload(doc.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
