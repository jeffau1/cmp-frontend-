import { Download, FileText } from "lucide-react";

interface DocumentCardProps {
  title: string;
  badge: {
    text: string;
    type: 'sla' | 'sow' | 'co-location' | 'nda' | 'other';
  };
  uploadDate: string;
  fileSize: string;
  onDownload?: () => void;
}

const badgeStyles = {
  sla: {
    background: 'rgba(3, 4, 94, 0.25)',
    color: '#03045E'
  },
  sow: {
    background: 'rgba(21, 162, 76, 0.15)',
    color: '#085827'
  },
  'co-location': {
    background: 'rgba(123, 56, 178, 0.25)',
    color: '#7B38B2'
  },
  nda: {
    background: 'rgba(180, 88, 8, 0.25)',
    color: '#B45808'
  },
  other: {
    background: 'rgba(220, 38, 38, 0.25)',
    color: '#DC2626'
  }
};

export function DocumentCard({ title, badge, uploadDate, fileSize, onDownload }: DocumentCardProps) {
  const badgeStyle = badgeStyles[badge.type];

  return (
    <div className="document-card p-6 lg:p-10 flex flex-col gap-2.5">
      <div className="flex flex-col gap-8 lg:gap-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8 w-full">
          {/* Document Icon */}
          <div className="flex items-center justify-center w-16 h-16 lg:w-[87px] lg:h-[87px] rounded-xl bg-red-500/25 p-3 lg:p-5 flex-shrink-0">
            <FileText className="w-8 h-8 lg:w-11 lg:h-11 text-[#DC2626]" />
          </div>

          {/* Document Info */}
          <div className="flex flex-col gap-2.5 flex-1 min-w-0">
            <h3 className="text-[#1E1E1E] text-xl lg:text-[32px] font-bold leading-normal break-words">
              {title}
            </h3>
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
              <div
                className="flex items-center justify-center px-3 lg:px-4 py-1.5 rounded-[44px] w-fit"
                style={{ backgroundColor: badgeStyle.background }}
              >
                <span
                  className="text-lg lg:text-xl font-bold"
                  style={{ color: badgeStyle.color }}
                >
                  {badge.text}
                </span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                <span className="text-[#1E1E1E]/50 text-lg lg:text-xl font-semibold">
                  Uploaded {uploadDate}
                </span>
                <div className="hidden lg:block w-1.5 h-1.5 rounded-full bg-[#1E1E1E]/50"></div>
                <span className="text-[#1E1E1E]/50 text-lg lg:text-xl font-semibold">
                  {fileSize}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Download Button */}
        <div className="flex justify-end">
          <button
            onClick={onDownload}
            className="download-button flex items-center justify-center gap-2 px-16 lg:px-18 py-4 rounded-lg hover:opacity-80 transition-opacity"
          >
            <Download className="w-7 h-7 text-[#1E1E1E]" />
            <span className="text-[#1E1E1E] text-xl font-semibold">Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}
