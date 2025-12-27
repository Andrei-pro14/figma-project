import HomeTopBar from "../components/HomeTopBar.tsx";
import ProjectBox from "../components/ProjectBox.tsx";
import { useState } from "react";
import type { ProjectBoxInt } from "../types/types.ts";
import { useNavigate } from "react-router-dom";

function Home() {
  const [boxProjects, setBoxProjects2] = useState<ProjectBoxInt[]>([]);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col p-10 w-full h-screen bg-[#1E1F22]">
      <HomeTopBar title={"Untitled"} setBoxProjects2={setBoxProjects2} />
      <span className="py-10 text-[40px] text-white flex flex-row items-center gap-2">
        Team Project
      </span>
      <div className="flex flex-wrap gap-5">
        {boxProjects.map((item, index) => {
          const titleStorage =
            localStorage.getItem(`projectTitle-${item.id}`) || item.item;
          return (
            <ProjectBox
              projectNumber={index}
              title={titleStorage}
              key={index}
              onclick={() => {
                navigate(`/projectPage/${item.id}`);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
export default Home;
