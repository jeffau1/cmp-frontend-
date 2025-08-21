import { FileText, Calendar } from "lucide-react";

interface CustomerCardProps {
  name: string;
  type: string;
  documents: number;
  date: string;
  avatarUrl?: string;
}

export default function CustomerCard({ name, type, documents, date, avatarUrl }: CustomerCardProps) {
  return (
    <div className="bg-white rounded-[10px] shadow-[0_0_4px_rgba(0,0,0,0.25)] p-10 space-y-8">
      
      <div className="flex items-center gap-4">
        <div className="w-[69px] h-[69px] rounded-full bg-[#EDEDED] flex-shrink-0"></div>
        <div className="space-y-1">
          <h3 className="text-[#1E1E1E] text-[32px] font-bold leading-normal">{name}</h3>
          <p className="text-[#1E1E1E]/50 text-xl font-semibold">{type}</p>
        </div>
      </div>

     
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-[#1C1B1F]" />
          <span className="text-[#1E1E1E] text-xl font-semibold">{documents} documents</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Calendar className="w-[19px] h-[21px] text-[#1C1B1F]" />
          <span className="text-[#1E1E1E] text-xl font-semibold">{date}</span>
        </div>
      </div>
    </div>
  );
}
