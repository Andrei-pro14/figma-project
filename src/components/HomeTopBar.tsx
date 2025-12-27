import { Check, PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { ProjectBoxInt } from "../types/types.ts";

interface HomeTopBarProps {
  title: string | null;
  setBoxProjects2: React.Dispatch<React.SetStateAction<ProjectBoxInt[]>>;
}

function HomeTopBar({ title, setBoxProjects2 }: HomeTopBarProps) {
  const [boxProjects, setBoxProjects] = useState<ProjectBoxInt[]>(() => {
    const saved = localStorage.getItem("projects");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(boxProjects));
  }, [boxProjects]);

  const handleAddBox = () => {
    const newProjectBox: ProjectBoxInt = {
      id: Date.now(),
      item: title || "",
    };

    setBoxProjects((prev) => [...prev, newProjectBox]);
  };

  useEffect(() => {
    setBoxProjects2(boxProjects);
  }, [boxProjects]);

  return (
    <div>
      <div className="flex justify-between items-center w-full">
        <div className="flex flex-row  w-40 h-13 bg-[#2B2D30] justify-center items-center rounded-2xl">
          <span className="flex flex-row text-white text-[40px] font-semibold">
            Figma{" "}
            <img
              src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
              alt=""
              className="w-7 h-7 mt-5"
            />
          </span>
        </div>
        <button
          onClick={handleAddBox}
          className="flex w-32 h-11 rounded-lg justify-between  items-center bg-blue-400 text-white cursor-pointer gap-1 p-2 hover:scale-97 hover:shadow-md hover:shadow-blue-600"
        >
          <PlusIcon className="w-5 h-5" /> Create <Check className="w-5 h-5" />
        </button>
      </div>
      <div className="flex w-full h-[1px] bg-gray-400 mt-2"></div>
    </div>
  );
}

export default HomeTopBar;
