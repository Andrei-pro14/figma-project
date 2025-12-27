import {
  ArrowUpRight,
  CheckIcon,
  ChevronDown,
  CircleIcon,
  HomeIcon,
  MousePointer,
  PenTool,
  Slash,
  Square,
  StarIcon,
  Trash,
  Triangle,
  Type,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Layer,
  Line,
  Rect,
  Stage,
  Circle,
  Arrow,
  Star,
  Transformer,
  Text,
} from "react-konva";
import { useNavigate, useParams } from "react-router-dom";
import Konva from "konva";
import * as React from "react";
import type { TextData, ShapeData, ShapeType } from "../../types/types.ts";

interface ToolBoxProps {
  isOpen: boolean;
  setShapeId: React.Dispatch<React.SetStateAction<string | number | null>>;
  shapeId: string | number | null;
  shapeSelected: number | null;
  setShapeSelected: React.Dispatch<React.SetStateAction<number | null>>;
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

function ToolBox({
  isOpen,
  shapeId,
  setShapeId,
  shapeSelected,
  setShapeSelected,
  shape,
  setShape,
  setPenToolId,
  penToolId,
  setLines,
  lines,
  setIsHoverOnPenTool,
  isHoverOnPenTool,
  text,
  setText,
  textId,
  setTextId,
  textClicked,
  setTextClicked,
  setIsSelected,
  selected,
}: ToolBoxProps) {
  const [active, setActive] = useState("mousePointer");
  const { id } = useParams();
  const [open2, setOpen2] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shapeRef = useRef<any>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const navigate = useNavigate();
  const canvasRef = useRef<any>(false);
  const [value, setValue] = useState("");
  const [isShowInput, setIsShowInput] = useState(false);
  const textRef = useRef(null);
  const trRef = useRef<any>(null);

  const handleMouseDown = (e: any) => {
    if (active === "penTool") {
      canvasRef.current = true;
      const pos = e.target.getStage().getPointerPosition();
      setLines([...lines, { points: [pos.x, pos.y], x: pos.x, y: pos.y }]);

      let lastLine = lines[lines.length - 1];
      lastLine.points = lastLine.points.concat([pos.x, pos.y]);
      lines.slice(lines.length - 1, 1, lastLine);
      setLines([...lines]);
    }
  };
  const handleMouseUp = () => {
    canvasRef.current = false;
    setPenToolId("");

    localStorage.setItem("penToolLine", JSON.stringify(lines));
  };

  useEffect(() => {
    text.map((text: TextData) => {
      setIsShowInput(text.showInput);
    });
  }, [text]);

  const handleTextSelected = (id: number | null) => {
    setTextId(id);
  };

  const dragEnd = (id: string | number, e: any) => {
    const newShape = shape.map((shape) => {
      return shape.id === id
        ? { ...shape, x: e.target.x(), y: e.target.y() }
        : shape;
    });
    setShape(newShape);
  };
  const dragText = (id: number, e: any) => {
    const newText = text.map((text: TextData) => {
      return text.id === id
        ? { ...text, x: e.target.x(), y: e.target.y() }
        : text;
    });
    setText(newText);
  };

  const handleSelected = (id: number | null) => {
    setShapeId(id);
  };

  const handleOpen2 = () => {
    setOpen2(!open2);
  };

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen2(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (selected && transformerRef.current && shapeRef.current) {
      transformerRef.current.nodes([shapeRef.current]);
    }
  }, [shapeSelected, shapeId]);

  useEffect(() => {
    if (textClicked && trRef.current && textRef.current) {
      trRef.current.nodes([textRef.current]);
    }
  }, [textClicked, textId]);

  const addShape = (type: ShapeType) => {
    const newShape: ShapeData = {
      id: Date.now(),
      fill: "#1E1F22",
      width: 320,
      height: 320,
      stroke: "#000",
      type,
      strokeWidth: 3,
      x: 200,
      y: 200,
      rotation: 0,
      points: {
        lines: [100, 100, 300, 300],
        triangle: [250, 450, 450, 450, 350, 250],
      },
      radius: 250,
    };
    setShape([...shape, newShape]);
  };

  const addText = (showText: boolean) => {
    const newText: TextData = {
      id: Date.now(),
      showInput: showText,
      value: value,
      x: Math.random() * window.innerWidth * 0.5,
      y: Math.random() * window.innerHeight * 0.5,
      fontSize: 36,
      rotation: 0,
    };
    setText([...text, newText]);
  };

  const handleDelete = (shapeid: string | number | null, e: any) => {
    e.stopPropagation();
    const shapeStore = localStorage.getItem(`shapes-${id}`);
    if (shapeStore) {
      const newStore = JSON.parse(shapeStore).filter((s: any) => {
        return s.id !== shapeid;
      });
      localStorage.setItem(`shapes-${id}`, JSON.stringify(newStore));
      setIsSelected(false);
      setShape(newStore);
      setPenToolId("");
    }
  };

  const handleDelete2 = (textId: string | number | null, e: any) => {
    e.stopPropagation();
    const textStore = localStorage.getItem("TextStore");
    if (textStore) {
      const newStore = JSON.parse(textStore).filter((s: any) => {
        return s.id !== textId;
      });
      localStorage.setItem("TextStore", JSON.stringify(newStore));
      setTextClicked(false);
      setText(newStore);
    }
  };
  const tool = [
    {
      id: "mousePointer",
      label: <MousePointer className="text-white" />,
    },
    {
      id: "square",
      label: (
        <Square
          className="text-white"
          onClick={() => {
            addShape("square");
          }}
        />
      ),
      chevronDown: (
        <ChevronDown
          size={14}
          className={` text-white ${open2 ? "rotate-180" : ""} transition`}
          onClick={handleOpen2}
        />
      ),
    },
    {
      id: "penTool",
      label: <PenTool className="text-white" />,
    },
    {
      id: "type",
      label: (
        <Type
          onClick={() => {
            setIsShowInput(true);
          }}
          className="text-white"
        />
      ),
    },
  ];

  return (
    <div className="flex relative justify-center items-center">
      <div className="flex absolute">
        <Stage
          ref={canvasRef}
          width={isOpen ? 1463 : 2300}
          height={innerHeight}
          onMouseDown={(e) => {
            if (e.target === e.target.getStage()) {
              setShapeId(null);
              setIsSelected(false);
              setPenToolId("");
              setIsShowInput(false);
              setValue("");
              setTextClicked(false);
              setTextId(null);
              if (active !== "penTool") {
                setActive("mousePointer");
              }
            }
            handleMouseDown(e);
          }}
          onMouseUp={handleMouseUp}
        >
          <Layer>
            {shape.map((shape) => {
              if (shape.type === "square") {
                return (
                  <Rect
                    ref={
                      shapeId === shape.id && shapeSelected === shapeId
                        ? shapeRef
                        : null
                    }
                    key={shape.id}
                    fill={shape.fill}
                    rotation={shape.rotation}
                    x={shape.x}
                    y={shape.y}
                    width={shape.width}
                    height={shape.height}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setShapeSelected(+shape.id);
                      setIsSelected(true);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node = e.target;
                      const scaleX = node.scaleX();
                      const scaleY = node.scaleY();

                      const newWidth = Math.max(5, node.width() * scaleX);
                      const newHeight = Math.max(5, node.height() * scaleY);

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        width: newWidth,
                        height: newHeight,
                        rotation: node.rotation(),
                      };
                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
              if (shape.type === "line") {
                return (
                  <Line
                    ref={shapeId === shape.id ? shapeRef : null}
                    key={shape.id}
                    rotation={shape.rotation}
                    x={shape.x}
                    y={shape.y}
                    radius={50}
                    fill={shape.fill}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    points={shape.points.lines}
                    strokeWidth={3}
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setIsSelected(true);
                      setShapeSelected(+shape.id);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node: any = e.target;
                      const scaleX = node.scaleX();
                      const scaleY = node.scaleY();
                      const pointsNode = node.points();

                      const newLine = pointsNode.map((point: any, i: any) =>
                        i % 2 === 0 ? point * scaleX : point * scaleY,
                      );

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        rotation: node.rotation(),
                        points: {
                          lines: newLine,
                        },
                      };
                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
              if (shape.type === "arrow") {
                return (
                  <Arrow
                    ref={shapeId === shape.id ? shapeRef : null}
                    key={shape.id}
                    rotation={shape.rotation}
                    x={shape.x}
                    y={shape.y}
                    radius={50}
                    fill={shape.fill}
                    points={shape.points.lines ? shape.points.lines : []}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setIsSelected(true);
                      setShapeSelected(+shape.id);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node: any = e.target;
                      const scaleX = node.scaleX();
                      const scaleY = node.scaleY();
                      const pointsNode = node.points();

                      const newLine = pointsNode.map((point: any, i: any) =>
                        i % 2 === 0 ? point * scaleX : point * scaleY,
                      );

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        rotation: node.rotation(),
                        points: {
                          lines: newLine,
                        },
                      };
                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
              if (shape.type === "circle") {
                return (
                  <Circle
                    ref={shapeId === shape.id ? shapeRef : null}
                    key={shape.id}
                    rotation={shape.rotation}
                    x={shape.x}
                    y={shape.y}
                    radius={shape.radius}
                    fill={shape.fill}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setIsSelected(true);
                      setShapeSelected(+shape.id);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node: any = e.target;
                      const scaleX = node.scaleX();

                      const newRadius = Math.max(5, node.radius() * scaleX);

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        rotation: node.rotation(),
                        radius: newRadius,
                      };

                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
              if (shape.type === "star") {
                return (
                  <Star
                    ref={shapeId === shape.id ? shapeRef : null}
                    key={shape.id}
                    x={shape.x}
                    y={shape.y}
                    rotation={shape.rotation}
                    numPoints={5}
                    innerRadius={60}
                    outerRadius={80}
                    fill={shape.fill}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    strokeWidth={2}
                    width={shape.width}
                    height={shape.height}
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setIsSelected(true);
                      setShapeSelected(+shape.id);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node = e.target;
                      const scaleX = node.scaleX();
                      const scaleY = node.scaleY();

                      const newWidth = Math.max(5, node.width() * scaleX);
                      const newHeight = Math.max(5, node.height() * scaleY);

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        width: newWidth,
                        height: newHeight,
                        rotation: node.rotation(),
                      };

                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
              if (shape.type === "triangle") {
                return (
                  <Line
                    ref={shapeId === shape.id ? shapeRef : null}
                    key={shape.id}
                    points={shape.points.triangle}
                    fill={shape.fill}
                    stroke={`${shapeId === shape.id || shapeSelected === shape.id ? "#0078D7" : shape.stroke}`}
                    strokeWidth={2}
                    x={shape.x}
                    y={shape.y}
                    rotation={shape.rotation}
                    closed
                    draggable
                    onDragEnd={(e) => {
                      dragEnd(shape.id, e);
                    }}
                    onClick={() => {
                      handleSelected(+shape.id);
                      setIsSelected(true);
                      setShapeSelected(+shape.id);
                      setPenToolId("");
                      setTextClicked(false);
                      setTextId(null);
                    }}
                    onMouseEnter={() => {
                      setShapeSelected(+shape.id);
                    }}
                    onMouseLeave={() => {
                      setShapeSelected(null);
                    }}
                    onTransformEnd={(e) => {
                      const node: any = e.target;
                      const scaleX = node.scaleX();
                      const scaleY = node.scaleY();
                      const pointsNode = node.points();

                      const newLine = pointsNode.map((point: any, i: any) =>
                        i % 2 === 0 ? point * scaleX : point * scaleY,
                      );

                      const newShape = {
                        ...shape,
                        x: node.x(),
                        y: node.y(),
                        rotation: node.rotation(),
                        points: {
                          triangle: newLine,
                        },
                      };
                      node.scaleX(1);
                      node.scaleY(1);

                      setShape((prevShape) =>
                        prevShape.map((shape) =>
                          shape.id === newShape.id ? newShape : shape,
                        ),
                      );
                    }}
                  />
                );
              }
            })}
            {lines
              ? lines.map((line: any, i: any) => {
                  return (
                    <Line
                      key={i}
                      points={line.points}
                      stroke={`${penToolId || isHoverOnPenTool ? "#0078D7" : "black"}`}
                      tension={0.5}
                      lineCap="round"
                      strokeWidth={2}
                      closed
                      draggable
                      onClick={() => {
                        setPenToolId("penToolId");
                        setShapeId(null);
                        setIsSelected(false);
                        setTextClicked(false);
                        setTextId(null);
                      }}
                      onMouseEnter={() => {
                        setIsHoverOnPenTool(true);
                      }}
                      onMouseLeave={() => {
                        setIsHoverOnPenTool(false);
                      }}
                    />
                  );
                })
              : []}
            {text.map((text) => {
              return (
                <Text
                  ref={textId === text.id ? textRef : null}
                  key={text.id}
                  x={text.x}
                  y={text.y}
                  // stroke={`${textId === text.id && textClicked || textId === text.id && textHover ? "#0078D7" : "black"}`}
                  strokeWidth={1}
                  text={text.value}
                  fontSize={text.fontSize}
                  rotation={text.rotation}
                  draggable
                  onClick={() => {
                    handleTextSelected(text.id);
                    setPenToolId("");
                    setTextClicked(true);
                    setIsSelected(false);
                    setShapeSelected(null);
                    setShapeId(null);
                  }}
                  onDragEnd={(e) => {
                    dragText(text.id, e);
                  }}
                  onTransformEnd={() => {
                    const node: any = textRef.current;
                    const scaleX = node.scaleX();
                    const newSize = Math.round(node.fontSize() * scaleX);
                    node.setAttrs({
                      scaleX: 1,
                      scaleY: 1,
                    });

                    const newText = {
                      ...text,
                      x: node.x(),
                      y: node.y(),
                      fontSize: Math.floor(newSize),
                      rotation: node.rotation(),
                    };

                    setText((prevText) =>
                      prevText.map((text) =>
                        text.id === newText.id ? newText : text,
                      ),
                    );
                  }}
                />
              );
            })}

            {selected && (
              <Transformer
                ref={transformerRef}
                boundBoxFunc={(_, newBox) => {
                  return newBox;
                }}
              />
            )}
            {textClicked && <Transformer ref={trRef} />}
          </Layer>
        </Stage>
      </div>

      <div
        onClick={() => {
          navigate("/");
        }}
        className={` absolute bg-black text-white w-25 gap-2 h-10 flex items-center justify-center rounded-lg ${isOpen ? "mb-220 ml-320" : "mb-220 ml-390"}  cursor-pointer hover:scale-98`}
      >
        <HomeIcon /> Home
      </div>

      <div className="w-100 h-15 relative bg-[#2C2C2C] mt-210 rounded-xl flex justify-evenly items-center ">
        {tool.map((item, index) => (
          <div key={index} className="flex items-center">
            <div
              onClick={() => {
                setActive(item.id);
              }}
              className={`w-10 h-10  ${active === item.id ? "bg-blue-500" : "hover:bg-[#383838] bg-transparent cursor-pointer -ml-3"}  rounded-xl flex justify-center items-center `}
            >
              {item.label}
            </div>
            <div
              key={index}
              className={`flex w-4 h-10 ${item.id === "type" || item.id === "penTool" || item.id === "mousePointer" ? "" : "hover:bg-[#383838]"} justify-center items-center rounded-lg`}
            >
              {item.chevronDown}
            </div>
          </div>
        ))}

        {selected || penToolId || textClicked ? (
          <div
            onClick={(e) => {
              handleDelete(shapeId, e);
              if (textId) {
                handleDelete2(textId, e);
              }
              if (penToolId) {
                localStorage.removeItem("penToolLine");
                setLines([]);
              }
            }}
            className="hover:bg-[#383838] bg-transparent rounded-xl flex justify-center items-center w-10 h-10 -ml-5"
          >
            <button className="flex justify-center items-center">
              <Trash className="flex justify-center items-center text-red-500 cursor-pointer" />
            </button>
          </div>
        ) : null}
      </div>

      {open2 && (
        <div
          ref={containerRef}
          className="absolute mt-147 ml-18 bg-[#1E1E1E] border border-gray-700 text-white p-3 rounded-lg shadow-lg min-w-[120px] z-50"
        >
          <button
            onClick={() => {
              addShape("square");
            }}
            className=" w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <Square className="text-white" /> Square
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addShape("line");
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <Slash size={20} className="text-white" /> Line
          </button>
          <button
            onClick={() => {
              addShape("arrow");
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <ArrowUpRight size={20} className="text-white" /> Arrow
          </button>
          <button
            onClick={() => {
              addShape("circle");
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <CircleIcon size={20} className="text-white" /> Circle
          </button>
          <button
            onClick={() => {
              addShape("triangle");
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <Triangle size={20} className="text-white" /> Triangle
          </button>
          <button
            onClick={() => {
              addShape("star");
            }}
            className="w-full text-left px-3 py-1 hover:bg-blue-500 flex gap-2 rounded"
          >
            <StarIcon size={20} className="text-white" /> Star
          </button>
        </div>
      )}
      {isShowInput && (
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="flex flex-row relative mt-174 -ml-61 bg-[#1E1E1E] border border-gray-700 text-white p-3 rounded-lg shadow-lg min-w-[120px] z-50"
        >
          <input
            type="text"
            onChange={(e) => setValue(e.target.value)}
            value={value}
            className=" outline-none"
          />
          <CheckIcon
            className="flex cursor-pointer hover:scale-95 hover:text-gray-200"
            onClick={() => {
              addText(false);
              setValue("");
            }}
          />
        </div>
      )}
    </div>
  );
}

export default ToolBox;
