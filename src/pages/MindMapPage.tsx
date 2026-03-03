import { useCallback } from 'react';
import ReactFlow, { 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  Connection,
  Edge
} from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes = [
  { id: '1', position: { x: 250, y: 0 }, data: { label: 'AcadLogix System' }, type: 'input' },
  { id: '2', position: { x: 0, y: 100 }, data: { label: 'Admin Module' } },
  { id: '3', position: { x: 250, y: 100 }, data: { label: 'Seating Module' } },
  { id: '4', position: { x: 500, y: 100 }, data: { label: 'Student Portal' } },
  { id: '5', position: { x: 750, y: 100 }, data: { label: 'Club Module' } },
  
  { id: '2a', position: { x: -100, y: 200 }, data: { label: 'Event Approval' } },
  { id: '2b', position: { x: 50, y: 200 }, data: { label: 'User Management' } },
  
  { id: '3a', position: { x: 200, y: 200 }, data: { label: 'Room Config' } },
  { id: '3b', position: { x: 350, y: 200 }, data: { label: 'Seating Gen' } },
  
  { id: '4a', position: { x: 500, y: 200 }, data: { label: 'Exam Schedule' } },
  { id: '5a', position: { x: 750, y: 200 }, data: { label: 'Event Proposal' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2' },
  { id: 'e1-3', source: '1', target: '3' },
  { id: 'e1-4', source: '1', target: '4' },
  { id: 'e1-5', source: '1', target: '5' },
  { id: 'e2-2a', source: '2', target: '2a' },
  { id: 'e2-2b', source: '2', target: '2b' },
  { id: 'e3-3a', source: '3', target: '3a' },
  { id: 'e3-3b', source: '3', target: '3b' },
  { id: 'e4-4a', source: '4', target: '4a' },
  { id: 'e5-5a', source: '5', target: '5a' },
];

export default function MindMapPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-[calc(100vh-160px)] w-full bg-white rounded-2xl border border-stone-200 overflow-hidden">
      <div className="p-4 border-b border-stone-100 bg-stone-50/50 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-stone-900">System Architecture Mind Map</h2>
          <p className="text-xs text-stone-500">Visual representation of the AcadLogix modules and hierarchy.</p>
        </div>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background color="#e5e7eb" gap={16} />
      </ReactFlow>
    </div>
  );
}
