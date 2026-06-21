import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

const AlertModal = ({ data, onClose }) => {
    if (!data) return null;
    
    return (
        <div className="alert-overlay" onClick={onClose}>
            <div className="alert-modal" onClick={(e) => e.stopPropagation()}>
                <div className="alert-header">
                    <span className="alert-icon">📊</span>
                    <h2 className="alert-title">Pipeline Analysis</h2>
                </div>
                <div className="alert-content">
                    <div className="alert-stat">
                        <span className="stat-label">Number of Nodes</span>
                        <span className="stat-value">{data.num_nodes}</span>
                    </div>
                    <div className="alert-stat">
                        <span className="stat-label">Number of Edges</span>
                        <span className="stat-value">{data.num_edges}</span>
                    </div>
                    <div className="alert-stat">
                        <span className="stat-label">Is Directed Acyclic Graph (DAG)</span>
                        <span className={`stat-value ${data.is_dag ? 'success' : 'error'}`}>
                            {data.is_dag ? '✓ Yes' : '✗ No'}
                        </span>
                    </div>
                </div>
                <div className="alert-footer">
                    <button className="alert-close-btn" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [alertData, setAlertData] = useState(null);

    const handleSubmit = async () => {
        setLoading(true);
        
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });
            
            if (!response.ok) {
                throw new Error('Failed to parse pipeline');
            }
            
            const data = await response.json();
            setAlertData(data);
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Error: Could not connect to the backend. Make sure the server is running.');
        } finally {
            setLoading(false);
        }
    };

    const handleCloseAlert = () => {
        setAlertData(null);
    };

    return (
        <>
            <div className="submit-container">
                <button 
                    className="submit-button" 
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span>⏳</span>
                            <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <span>🚀</span>
                            <span>Submit Pipeline</span>
                        </>
                    )}
                </button>
            </div>
            <AlertModal data={alertData} onClose={handleCloseAlert} />
        </>
    );
};
