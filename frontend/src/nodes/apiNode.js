import { useState } from 'react';
import BaseNode, { NodeField, NodeInput, NodeSelect } from './BaseNode';
import { FaGlobe } from 'react-icons/fa';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon={<FaGlobe />}
      inputs={[
        { id: 'headers' },
        { id: 'body' }
      ]}
      outputs={[
        { id: 'response' },
        { id: 'error' }
      ]}
      className="api-node"
    >
      <NodeField label="Method">
        <NodeSelect
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          options={[
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
            { value: 'PATCH', label: 'PATCH' }
          ]}
        />
      </NodeField>
      <NodeField label="URL">
        <NodeInput
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com"
        />
      </NodeField>
    </BaseNode>
  );
};
