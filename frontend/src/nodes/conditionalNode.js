import { useState } from 'react';
import BaseNode, { NodeField, NodeInput, NodeSelect } from './BaseNode';
import { BsShuffle } from 'react-icons/bs';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [operator, setOperator] = useState(data?.operator || 'equals');

  return (
    <BaseNode
      id={id}
      title="Conditional"
      icon={<BsShuffle />}
      inputs={[{ id: 'input' }]}
      outputs={[
        { id: 'true' },
        { id: 'false' }
      ]}
      className="conditional-node"
    >
      <NodeField label="Operator">
        <NodeSelect
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          options={[
            { value: 'equals', label: 'Equals' },
            { value: 'not_equals', label: 'Not Equals' },
            { value: 'is_truthy', label: 'Is Truthy' },
            { value: 'is_falsy', label: 'Is Falsy' },
            { value: 'exists', label: 'Exists' }
          ]}
        />
      </NodeField>
      <NodeField label="Compare Value">
        <NodeInput
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="comparison value"
        />
      </NodeField>
      <div className="node-info">
        <span className="info-label success">✓ True</span>
        <span className="info-label error">✗ False</span>
      </div>
    </BaseNode>
  );
};
