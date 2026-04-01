import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { Trajectory, type TrajectoryParams } from "../Trajectory/Trajectory";

import type { Point, SavedTrajectory } from "../../types/Trajectory";
import { TrajectoryCords } from "../TrajectoryCords/TrajectoryCords";
import { AxisNumbers } from "../utils/AxisNumbers";
import { TrajectoryStatic } from "../utils/TrajectoryStatic";
import "./trajectoryForm.css";

export const TrajectoryForm = () => {
    const [form, setForm] = useState<TrajectoryParams>({
        x0: 0,
        y0: 0,
        z0: 0,
        m: 1,
        k: 0.1,
        v0: 0,
        theta: 0,
        phi: 0,
    });

    const [trajectories, setTrajectories] = useState<SavedTrajectory[]>([]);
    const [currentPoints, setCurrentPoints] = useState<Point[]>([]);

    const [params, setParams] = useState<TrajectoryParams | null>(null);
    const [runId, setRunId] = useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: parseFloat(value) || 0,
        }));
    };

    const handleVisualize = () => {
        setParams({ ...form });
        setRunId((prev) => prev + 1);
    };

    const handleSave = () => {
        if (!params || currentPoints.length === 0) return;

        setTrajectories((prev) => [
            ...prev,
            {
                id: Date.now(),
                params,
                points: currentPoints,
            },
        ]);
    };

    const handleDelete = (id: number) => {
        setTrajectories((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <div className="container">
            <div className="controls">
                <h2>Projectile Motion Visualizer</h2>
                <input
                    type="number"
                    name="x0"
                    placeholder="Start X, x0"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="y0"
                    placeholder="Start Y, y0"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="z0"
                    placeholder="Start Z, z0"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="m"
                    placeholder="Mass, m"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="k"
                    placeholder="Damping coefficient, k"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="v0"
                    placeholder="Initial Velocity, v0"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="theta"
                    placeholder="Launch angle θ (degrees)"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="phi"
                    placeholder="Azimuthal angle φ (degrees)"
                    onChange={handleChange}
                />

                <button onClick={handleVisualize}>Visualize</button>
                <button onClick={handleSave}>Save</button>

                <div className="saved-list">
                    {trajectories.map((t) => (
                        <div key={t.id}>
                            <span>
                                x: {t.params.x0} y: {t.params.y0} z:{" "}
                                {t.params.z0}, v0: {t.params.v0}, θ:{" "}
                                {t.params.z0}, v0: {t.params.v0}, θ:{" "}
                                {t.params.theta}°, φ: {t.params.phi}°
                            </span>
                            <button onClick={() => handleDelete(t.id)}>
                                X
                            </button>
                        </div>
                    ))}
                </div>
            </div>
            <div className="trajectory">
                <Canvas camera={{ position: [40, 40, 40], fov: 60 }}>
                    <ambientLight />
                    <pointLight position={[10, 10, 10]} />

                    {params && (
                        <Trajectory
                            key={runId}
                            {...params}
                            onPointsUpdate={setCurrentPoints}
                        />
                    )}

                    {trajectories.map((t) => (
                        <TrajectoryStatic key={t.id} points={t.points} />
                    ))}

                    <axesHelper args={[100]} />
                    <gridHelper args={[200, 200, `red`, `gray`]} />
                    <AxisNumbers />

                    <OrbitControls />
                </Canvas>
                <div className="trajectory-cords">
                    <TrajectoryCords pts={currentPoints} />
                </div>
            </div>
        </div>
    );
};
