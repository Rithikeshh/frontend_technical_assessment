import { useState, useRef, useMemo, useEffect } from 'react';
import { MdOutlineEditNote } from 'react-icons/md';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const editableRef = useRef(null);

  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    const seen = new Set();

    while ((match = regex.exec(currText)) !== null) {
      const varName = match[1];
      if (!seen.has(varName)) {
        seen.add(varName);
        matches.push(varName);
      }
    }
    return matches;
  }, [currText]);

  useEffect(() => {
    if (editableRef.current) {
      editableRef.current.innerText = data?.text || '{{input}}';
    }
  }, []);

  const handleInput = (e) => {
    setCurrText(e.currentTarget.innerText);
  };


  return (
    <div className="base-node text-node">
      {variables.map((varName, index) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${((index + 1) / (variables.length + 1)) * 100}%`,
          }}
          className="node-handle input-handle variable-handle"
        />
      ))}

      <div className="node-header">
        <span className="node-icon"><MdOutlineEditNote /></span>
        <span className="node-title">Text</span>
      </div>

      <div className="node-body">
        <div className="node-field">
          <label className="node-field-label">
            Text
            {variables.length > 0 && (
              <span className="variable-count">
                ({variables.length} variable{variables.length > 1 ? 's' : ''})
              </span>
            )}
          </label>
          <div className="node-field-content">
            <div
              ref={editableRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              className="node-editable nodrag nowheel"
              data-placeholder="Enter text... Use {{variableName}} to create input handles"
            />
          </div>
        </div>

        {variables.length > 0 && (
          <div className="variables-list">
            {variables.map((varName) => (
              <span key={varName} className="variable-tag">
                {varName}
              </span>
            ))}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
        className="node-handle output-handle"
      />
    </div>
  );
};
