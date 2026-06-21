import { useState } from 'react';
import BaseNode, { NodeField, NodeInput, NodeSelect } from './BaseNode';
import { MdOutlineOutput } from 'react-icons/md';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setOutputType(e.target.value);

  return (
    <BaseNode
      id={id}
      title="Output"
      icon={<MdOutlineOutput />}
      inputs={[{ id: 'value' }]}
      className="output-node"
    >
      <NodeField label="Name">
        <NodeInput value={currName} onChange={handleNameChange} placeholder="Enter name..." />
      </NodeField>
      <NodeField label="Type">
        <NodeSelect
          value={outputType}
          onChange={handleTypeChange}
          options={[
            { value: 'Text', label: 'Text' },
            { value: 'Image', label: 'Image' }
          ]}
        />
      </NodeField>
    </BaseNode>
  );
};
