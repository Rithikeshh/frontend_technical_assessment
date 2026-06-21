// transformNode.js - Data Transform Node

import { useState } from 'react';
import BaseNode, { NodeField, NodeSelect, NodeTextArea } from './BaseNode';
import { BsFillLightningChargeFill } from 'react-icons/bs';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'map');
  const [expression, setExpression] = useState(data?.expression || '');

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon={<BsFillLightningChargeFill />}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
      className="transform-node"
    >
      <NodeField label="Operation">
        <NodeSelect
          value={transformType}
          onChange={(e) => setTransformType(e.target.value)}
          options={[
            { value: 'map', label: 'Map' },
            { value: 'reduce', label: 'Reduce' },
            { value: 'flatten', label: 'Flatten' },
            { value: 'sort', label: 'Sort' },
            { value: 'unique', label: 'Unique' }
          ]}
        />
      </NodeField>
      <NodeField label="Expression">
        <NodeTextArea
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="item => item.value"
        />
      </NodeField>
    </BaseNode>
  );
};
