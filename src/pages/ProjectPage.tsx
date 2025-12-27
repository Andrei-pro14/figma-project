import LeftSideProject from "../components/subComponents/LeftSideProject.tsx";
import WorkingTable from "../components/subComponents/WorkingTable.tsx";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { PanelLeft } from "lucide-react";
import type { ShapeData, TextData } from "../types/types.ts";

function ProjectPage() {
  // const location = useLocation();
  const { id } = useParams();
  const [isOpen, setIsOpen] = useState(true);
  const [title, setTitle] = useState(() => {
    return localStorage.getItem(`projectTitle-${id}`) || "Unditled";
  });
  const [shapeSelected, setShapeSelected] = useState<number | null>(null);
  const [shapeId, setShapeId] = useState<number | null | string>(null);
  const [shape, setShape] = useState<ShapeData[]>(() => {
    const saved = localStorage.getItem(`shapes-${id}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [lines, setLines] = useState<any>(() => {
    const saved = localStorage.getItem(`penToolLine-${id}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [text, setText] = useState<TextData[]>(() => {
    const saved = localStorage.getItem(`TextStore-${id}`);
    return saved ? JSON.parse(saved) : [];
  });
  const [penToolId, setPenToolId] = useState("");
  const [isHoverOnPenTool, setIsHoverOnPenTool] = useState(false);
  const [textId, setTextId] = useState<any>(0);
  const [textClicked, setTextClicked] = useState(false);
  const [selected, setIsSelected] = useState(false);

  useEffect(() => {
    localStorage.setItem(`TextStore-${id}`, JSON.stringify(text));
  }, [text]);

  useEffect(() => {
    localStorage.setItem(`penToolLine-${id}`, JSON.stringify(lines));
  }, [lines]);

  const handleNewTitle = (newTitle: string) => {
    setTitle(newTitle);
    localStorage.setItem(`projectTitle-${id}`, newTitle);
  };

  useEffect(() => {
    localStorage.setItem(`shapes-${id}`, JSON.stringify(shape));
  }, [shape]);

  const handleClose = () => {
    setIsOpen(false);
  };
  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <div className="flex no-scrollbar">
      {isOpen ? (
        <LeftSideProject
          title={title}
          handleNewTitle={handleNewTitle}
          handleClose={handleClose}
          shapeSelected={shapeSelected}
          setShapeSelected={setShapeSelected}
          setShapeId={setShapeId}
          shapeId={shapeId}
          shape={shape}
          lines={lines}
          penToolId={penToolId}
          setPenToolId={setPenToolId}
          setIsHoverOnPenTool={setIsHoverOnPenTool}
          isHoverOnPenTool={isHoverOnPenTool}
          text={text}
          textId={textId}
          setTextId={setTextId}
          setTextClicked={setTextClicked}
          setIsSelected={setIsSelected}
        />
      ) : (
        <div className="flex justify-center items-center w-40 h-14 m-5 text-white rounded-2xl bg-[#2C2C2C] z-80">
          <div
            onClick={handleOpen}
            className="flex justify-center cursor-pointer items-center  w-33 h-11 gap-4 rounded-lg hover:bg-[#383838]"
          >
            <button
              className={`cursor-pointer ${title.length > 10 ? "text-[14px]" : ""}`}
            >
              {title}
            </button>
            <PanelLeft onClick={handleClose} size={20} />
          </div>
        </div>
      )}

      <WorkingTable
        setShapeId={setShapeId}
        shapeId={shapeId}
        isOpen={isOpen}
        shapeSelected={shapeSelected}
        setShapeSelected={setShapeSelected}
        setShape={setShape}
        shape={shape}
        setLines={setLines}
        penToolId={penToolId}
        setPenToolId={setPenToolId}
        lines={lines}
        setIsHoverOnPenTool={setIsHoverOnPenTool}
        isHoverOnPenTool={isHoverOnPenTool}
        setText={setText}
        text={text}
        textId={textId}
        setTextId={setTextId}
        setTextClicked={setTextClicked}
        textClicked={textClicked}
        setIsSelected={setIsSelected}
        selected={selected}
      />
    </div>
  );
}
export default ProjectPage;
