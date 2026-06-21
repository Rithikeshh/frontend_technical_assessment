import { useState } from 'react';
import BaseNode, { NodeField, NodeSelect, NodeTextArea } from './BaseNode';
import { FaDatabase } from 'react-icons/fa';

export const DatabaseNode = ({ id, data }) => {
  const [dbType, setDbType] = useState(data?.dbType || 'postgresql');
  const [query, setQuery] = useState(data?.query || '');

  return (
    <BaseNode
      id={id}
      title="Database"
      icon={<FaDatabase />}
      inputs={[
        { id: 'connection' },
        { id: 'params' }
      ]}
      outputs={[
        { id: 'results' },
        { id: 'error' }
      ]}
      className="database-node"
    >
      <NodeField label="Database">
        <NodeSelect
          value={dbType}
          onChange={(e) => setDbType(e.target.value)}
          options={[
            { value: 'postgresql', label: 'PostgreSQL' },
            { value: 'mysql', label: 'MySQL' },
            { value: 'mongodb', label: 'MongoDB' },
            { value: 'sqlite', label: 'SQLite' }
          ]}
        />
      </NodeField>
      <NodeField label="Query">
        <NodeTextArea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SELECT * FROM..."
        />
      </NodeField>
    </BaseNode>
  );
};
