import { Tag } from "lucide-react";

interface ProjectBoxProps {
  title: string | null;
  onclick: () => void;
  projectNumber: number;
}

function ProjectBox({ title, onclick, projectNumber }: ProjectBoxProps) {
  return (
    <div
      onClick={onclick}
      className="w-84 h-63 rounded-2xl cursor-pointer flex flex-col"
    >
      <div className="w-84 h-48 bg-[#4CB556] rounded-t-2xl border flex justify-center items-center border-gray-500 border-b-0">
        <span className="text-[25px]">
          Project <span className="text-[100px]">{projectNumber + 1}</span>
        </span>
      </div>
      <div className="w-84 h-15 bg-[#1E1F22] gap-2 rounded-b-2xl border border-gray-500 border-t-0 flex flex-row p-5">
        <div className="w-6 h-6 rounded-sm flex items-center justify-center bg-blue-400">
          <Tag size={14} color="#fff" />
        </div>
        <span className="text-gray-100 text-[16px] ">{title}</span>
      </div>
    </div>
  );
}

export default ProjectBox;
