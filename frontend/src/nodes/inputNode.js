import { useState } from 'react';
import BaseNode, { NodeField, NodeInput, NodeSelect } from './BaseNode';
import { MdOutlineInput } from 'react-icons/md';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setInputType(e.target.value);

  return (
    <BaseNode
      id={id}
      title="Input"
      icon={<MdOutlineInput />}
      outputs={[{ id: 'value' }]}
      className="input-node"
    >
      <NodeField label="Name">
        <NodeInput value={currName} onChange={handleNameChange} placeholder="Enter name..." />
      </NodeField>
      <NodeField label="Type">
        <NodeSelect
          value={inputType}
          onChange={handleTypeChange}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' }
          ]}
        />
      </NodeField>
    </BaseNode>
  );
};
