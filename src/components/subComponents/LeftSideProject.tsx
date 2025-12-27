import {
  ArrowUpRight,
  CircleIcon,
  PanelLeft,
  PenTool,
  Slash,
  Square,
  StarIcon,
  Triangle,
  Type,
} from "lucide-react";
import { useState } from "react";
import * as React from "react";
import type { ShapeData, TextData } from "../../types/types.ts";

interface LeftSideProjectProps {
  title: string;
  handleClose: () => void;
  setShapeSelected: React.Dispatch<React.SetStateAction<number | null>>;
  shapeSelected: number | null;
  setShapeId: React.Dispatch<React.SetStateAction<string | number | null>>;
  shape: ShapeData[];
  shapeId: string | number | null;
  handleNewTitle: (newTitle: string) => void;
  lines: any;
  penToolId: string;
  isHoverOnPenTool: boolean;
  setIsHoverOnPenTool: React.Dispatch<React.SetStateAction<boolean>>;
  setPenToolId: React.Dispatch<React.SetStateAction<string>>;
  text: TextData[];
  textId: any;
  setTextId: React.Dispatch<any>;
  setTextClicked: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSelected: React.Dispatch<React.SetStateAction<boolean>>;
}

function LeftSideProject({
  title,
  handleNewTitle,
  handleClose,
  setShapeSelected,
  shapeSelected,
  setShapeId,
  shape,
  shapeId,
  lines,
  penToolId,
  isHoverOnPenTool,
  setIsHoverOnPenTool,
  setPenToolId,
  text,
  textId,
  setTextId,
  setTextClicked,
  setIsSelected,
}: LeftSideProjectProps) {
  const [inputButton, setInputButton] = useState(false);

  document.addEventListener("mousedown", () => {
    setShapeSelected(null);
  });

  const handleKeyDown = (e: any) => {
    if (e.key === "Enter") {
      setInputButton(false);
    }
  };
  return (
    <div className="p-5 text-white w-110 h-screen bg-[#2C2C2C] rounded-l-lg">
      <div className="flex justify-between w-100">
        <div
          className={`${inputButton ? "" : "w-30 h-8 flex p-2 items-center hover:bg-[#383838] rounded-lg"}`}
        >
          {inputButton ? (
            <input
              type="text"
              autoFocus
              onKeyDown={handleKeyDown}
              className="w-60 h-8 outline-none border border-blue-300 rounded-lg p-2"
              value={title}
              onChange={(e) => handleNewTitle(e.target.value)}
              onBlur={() => {
                setInputButton(false);
              }}
            />
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setInputButton(true);
              }}
            >
              {title}
            </button>
          )}
        </div>
        <PanelLeft
          onClick={handleClose}
          size={24}
          className="cursor-pointer hover:scale-95"
        />
      </div>
      <div className="flex w-full h-[1px] bg-gray-400 mt-2"></div>
      <span className="flex py-5 text-[14px]">Layers</span>
      <ul className="text-[#E9EAEA]">
        {shape
          ? shape.map((shape: any) => {
              return (
                <li
                  onMouseEnter={() => {
                    setShapeSelected(shape.id);
                  }}
                  onMouseLeave={() => {
                    setShapeSelected(null);
                  }}
                  onClick={() => {
                    setShapeSelected(shape.id);
                    setIsSelected(true);
                    setShapeId(shape.id);
                    setTextClicked(false);
                    setTextId(null);
                  }}
                  key={shape.id}
                  className={`py-2 p-2 flex flex-row gap-2  ${shapeId !== shape.id && shapeSelected === shape.id ? "bg-[#383838]" : shapeId === shape.id && "bg-[#4A5878]"}`}
                >
                  {(shape.type === "square" && (
                    <Square className="text-white" />
                  )) ||
                    (shape.type === "arrow" && (
                      <ArrowUpRight size={20} className="text-white" />
                    )) ||
                    (shape.type === "star" && (
                      <StarIcon size={20} className="text-white" />
                    )) ||
                    (shape.type === "line" && (
                      <Slash size={20} className="text-white" />
                    )) ||
                    (shape.type === "circle" && (
                      <CircleIcon size={20} className="text-white" />
                    )) ||
                    (shape.type === "triangle" && (
                      <Triangle size={20} className="text-white" />
                    ))}
                  {shape.type}
                </li>
              );
            })
          : null}
        {lines
          ? lines.map((_: any, i: any) => (
              <li
                key={i}
                onMouseEnter={() => {
                  setIsHoverOnPenTool(true);
                }}
                onMouseLeave={() => {
                  setIsHoverOnPenTool(false);
                }}
                onClick={() => {
                  setPenToolId("penToolId");
                }}
                className={`py-2 p-2 flex flex-row gap-2 ${penToolId === "" ? "hover:bg-[#383838]" : penToolId === "penToolId" && "bg-[#4A5878]"} ${penToolId === "penToolId" ? "" : isHoverOnPenTool ? "bg-[#383838]" : ""}`}
              >
                <PenTool className="text-white" /> PenToolLine
              </li>
            ))
          : null}
        {text.map((text, i) => (
          <li
            onClick={() => {
              setTextClicked(true);
              setTextId(text.id);
              setShapeSelected(null);
              setShapeId(null);
              setIsSelected(false);
            }}
            key={i}
            className={`py-2 p-2 flex flex-row gap-2 ${textId !== text.id ? "hover:bg-[#383838]" : textId === text.id && "bg-[#4A5878]"}`}
          >
            <Type className="text-white" /> {text.value}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default LeftSideProject;
