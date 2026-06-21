import { DraggableNode } from './draggableNode';
import { FaGlobe, FaDatabase, FaRobot, FaSearch } from "react-icons/fa";
import { MdOutlineInput, MdOutlineOutput, MdOutlineEditNote } from "react-icons/md";
import { BsFillLightningChargeFill, BsShuffle } from "react-icons/bs";

export const PipelineToolbar = () => {
    return (
        <div className="pipeline-toolbar">
            <div className="toolbar-header">
                <h1 className="toolbar-title">VectorShift Pipeline Builder</h1>
                <p className="toolbar-subtitle">Drag and drop nodes to build your pipeline</p>
            </div>
            <div className="toolbar-nodes">
                <div className="node-category">
                    <span className="category-label">I/O</span>
                    <div className="category-nodes">
                        <DraggableNode type='customInput' label='Input' icon={<MdOutlineInput />} />
                        <DraggableNode type='customOutput' label='Output' icon={<MdOutlineOutput />} />
                    </div>
                </div>
                <div className="node-category">
                    <span className="category-label">AI</span>
                    <div className="category-nodes">
                        <DraggableNode type='llm' label='LLM' icon={<FaRobot />} />
                        <DraggableNode type='text' label='Text' icon={<MdOutlineEditNote />} />
                    </div>
                </div>
                <div className="node-category">
                    <span className="category-label">Data</span>
                    <div className="category-nodes">
                        <DraggableNode type='api' label='API' icon={<FaGlobe />} />
                        <DraggableNode type='database' label='Database' icon={<FaDatabase />} />
                    </div>
                </div>
                <div className="node-category">
                    <span className="category-label">Logic</span>
                    <div className="category-nodes">
                        <DraggableNode type='filter' label='Filter' icon={<FaSearch />} />
                        <DraggableNode type='transform' label='Transform' icon={<BsFillLightningChargeFill />} />
                        <DraggableNode type='conditional' label='Conditional' icon={<BsShuffle />} />
                    </div>
                </div>
            </div>
        </div>
    );
};
