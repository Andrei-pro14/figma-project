import ToolBox from "./ToolBox.tsx";
import type { TextData, ShapeData } from "../../types/types.ts";

interface WorkingTableProps {
  isOpen: boolean;
  shapeSelected: number | null;
  setShapeSelected: React.Dispatch<React.SetStateAction<number | null>>;
  setShapeId: React.Dispatch<React.SetStateAction<string | number | null>>;
  shapeId: string | number | null;
  setShape: React.Dispatch<React.SetStateAction<ShapeData[]>>;
  shape: ShapeData[];
  setLines: React.Dispatch<any>;
  penToolId: string;
  setPenToolId: React.Dispatch<React.SetStateAction<string>>;
  lines: any;
  setIsHoverOnPenTool: React.Dispatch<React.SetStateAction<boolean>>;
  isHoverOnPenTool: boolean;
  setText: React.Dispatch<React.SetStateAction<TextData[]>>;
  text: TextData[];
  setTextId: React.Dispatch<any>;
  textId: any;
  setTextClicked: React.Dispatch<React.SetStateAction<boolean>>;
  textClicked: boolean;
  setIsSelected: React.Dispatch<React.SetStateAction<boolean>>;
  selected: boolean;
}

function WorkingTable({
  isOpen,
  shapeSelected,
  setShapeSelected,
  setShapeId,
  shapeId,
  setShape,
  shape,
  setPenToolId,
  penToolId,
  setLines,
  lines,
  setIsHoverOnPenTool,
  isHoverOnPenTool,
  setText,
  text,
  textId,
  setTextId,
  setTextClicked,
  textClicked,
  selected,
  setIsSelected,
}: WorkingTableProps) {
  return (
    <div className="flex w-full h-screen bg-[#F5F5F5] rounded-r-lg justify-center items-center">
      <ToolBox
        isOpen={isOpen}
        setShapeId={setShapeId}
        shapeId={shapeId}
        shapeSelected={shapeSelected}
        setShapeSelected={setShapeSelected}
        setShape={setShape}
        shape={shape}
        setPenToolId={setPenToolId}
        penToolId={penToolId}
        setLines={setLines}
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
export default WorkingTable;
