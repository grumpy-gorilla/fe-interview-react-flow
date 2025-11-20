import { useState, useCallback } from "react";
import type { Connection, EdgeChange, NodeChange } from "@xyflow/system";
import {
    ReactFlow,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    type Edge,
    type Node,
    Background,
    Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useQuery } from "@tanstack/react-query";

// TODO: fill in your candidate id
const CANDIDATE_ID = "";
const BASE_URL = "https://graph-canvas-server-255258756697.europe-west1.run.app";

export default function App() {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);

    let onNodesChange = useCallback(
        (changes: NodeChange<Node>[]) =>
            setNodes((nodesSnapshot) =>
                applyNodeChanges(changes, nodesSnapshot)
            ),
        []
    );
    let onEdgesChange = useCallback(
        (changes: EdgeChange<Edge>[]) =>
            setEdges((edgesSnapshot) =>
                applyEdgeChanges(changes, edgesSnapshot)
            ),
        []
    );
    let onConnect = useCallback(
        (params: Connection) =>
            setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        []
    );

    let addNode = useCallback(
        (label: string) => {
            setNodes((nodes) => [
                ...nodes,
                {
                    id: `n_${crypto.randomUUID()}`,
                    position: { x: Math.random() * 100, y: Math.random() * 100 }, // Randomize so they don't stack perfectly on top of 0,0
                    data: { label },
                    type: "default",
                },
            ]);
        },
        [setNodes]
    );

    // --- TASK: Implement Persistence ---
    // 1. Fetch existing graph on load
    let { data: _, error } = useQuery({
        queryKey: ["graph_file"],
        queryFn: async function fetchGraphFile() {
            // todo: implement
            return null;
        },
        retry: false,
        refetchOnWindowFocus: false,
    });

    // TODO: Sync remote graph data into local state (nodes/edges)

    // TODO: Implement Auto-Save (POST /file) on changes (Debounced)

    if (error) {
        console.log(`[ERROR] app.fetch_graph_file.err err=${error.message}`);
    }

    return (
        <div style={{ width: "100vw", height: "100vh" }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
            >
                <Background />
                <AddNodePanel addNode={addNode} />
            </ReactFlow>
        </div>
    );
}

type AddNodePanelProps = {
    addNode: (label: string) => void;
};

function AddNodePanel({ addNode }: AddNodePanelProps) {
    let onSubmit = useCallback(
        (event: React.FormEvent<HTMLFormElement>) => {
          // todo: implement

        },
        [addNode]
    );

    return (
        <Panel position="top-right">
            <form
                onSubmit={onSubmit}
                className=""
            >
                <div className="">
                    <div>
                        <label
                            htmlFor="label"
                            className=""
                        >
                            Label
                        </label>
                        <div className="">
                            <input
                                id="label"
                                name="label"
                                type="text"
                                placeholder="Node Label"
                                className=""
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className=""
                    >
                        Add Node
                    </button>
                </div>
            </form>
        </Panel>
    );
}
