import { useState } from 'react';
import BaseNode, { NodeField, NodeInput, NodeSelect } from './BaseNode';
import { FaSearch } from 'react-icons/fa';

export const FilterNode = ({ id, data }) => {
  const [field, setField] = useState(data?.field || '');
  const [operator, setOperator] = useState(data?.operator || 'equals');
  const [value, setValue] = useState(data?.value || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon={<FaSearch />}
      inputs={[{ id: 'data' }]}
      outputs={[
        { id: 'matched' },
        { id: 'unmatched' }
      ]}
      className="filter-node"
    >
      <NodeField label="Field">
        <NodeInput
          value={field}
          onChange={(e) => setField(e.target.value)}
          placeholder="field_name"
        />
      </NodeField>
      <NodeField label="Condition">
        <NodeSelect
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          options={[
            { value: 'equals', label: 'Equals' },
            { value: 'not_equals', label: 'Not Equals' },
            { value: 'contains', label: 'Contains' },
            { value: 'greater_than', label: 'Greater Than' },
            { value: 'less_than', label: 'Less Than' }
          ]}
        />
      </NodeField>
      <NodeField label="Value">
        <NodeInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="filter value"
        />
      </NodeField>
    </BaseNode>
  );
};
