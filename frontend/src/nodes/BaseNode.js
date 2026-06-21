import { Handle, Position } from 'reactflow';

const BaseNode = ({
  id,
  title,
  icon,
  children,
  inputs = [],
  outputs = [],
  style = {},
  headerStyle = {},
  bodyStyle = {},
  className = ''
}) => {
  const inputCount = inputs.length;
  const outputCount = outputs.length;

  const getHandlePosition = (index, total) => {
    if (total === 1) return 50;
    return ((index + 1) / (total + 1)) * 100;
  };

  return (
    <div className={`base-node ${className}`} style={style}>

      {inputs.map((input, index) => (
        <Handle
          key={`input-${input.id || index}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id || `input-${index}`}`}
          style={{ top: `${getHandlePosition(index, inputCount)}%` }}
          className="node-handle input-handle"
        />
      ))}

      <div className="node-header" style={headerStyle}>
        {icon && <span className="node-icon">{icon}</span>}
        <span className="node-title">{title}</span>
      </div>

      <div className="node-body" style={bodyStyle}>
        {children}
      </div>

      {outputs.map((output, index) => (
        <Handle
          key={`output-${output.id || index}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id || `output-${index}`}`}
          style={{ top: `${getHandlePosition(index, outputCount)}%` }}
          className="node-handle output-handle"
        />
      ))}
    </div>
  );
};

export const NodeField = ({ label, children, className = '' }) => (
  <div className={`node-field ${className}`}>
    {label && <label className="node-field-label">{label}</label>}
    <div className="node-field-content">{children}</div>
  </div>
);

export const NodeSelect = ({ value, onChange, options, className = '' }) => (
  <select
    value={value}
    onChange={onChange}
    className={`node-select ${className}`}
  >
    {options.map(opt => (
      <option key={opt.value} value={opt.value}>{opt.label}</option>
    ))}
  </select>
);

export const NodeInput = ({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  className = ''
}) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`node-input ${className}`}
  />
);

export const NodeTextArea = ({
  value,
  onChange,
  placeholder = '',
  className = '',
  style = {}
}) => (
  <textarea
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`node-textarea ${className}`}
    style={style}
  />
);

export default BaseNode;
