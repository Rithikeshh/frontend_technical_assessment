import { useState } from 'react';
import BaseNode, { NodeField, NodeSelect } from './BaseNode';
import { FaRobot } from 'react-icons/fa';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4');

  return (
    <BaseNode
      id={id}
      title="LLM"
      icon={<FaRobot />}
      inputs={[
        { id: 'system' },
        { id: 'prompt' }
      ]}
      outputs={[{ id: 'response' }]}
      className="llm-node"
    >
      <NodeField label="Model">
        <NodeSelect
          value={model}
          onChange={(e) => setModel(e.target.value)}
          options={[
            { value: 'gpt-4', label: 'GPT-4' },
            { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
            { value: 'claude-3', label: 'Claude 3' }
          ]}
        />
      </NodeField>
      <div className="node-info">
        <span className="info-label">System</span>
        <span className="info-label">Prompt</span>
      </div>
    </BaseNode>
  );
};
