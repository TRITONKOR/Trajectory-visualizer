import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { Trajectory, type TrajectoryParams } from "../Trajectory/Trajectory";

import { AxisNumbers } from "../utils/AxisNumbers";
import "./trajectoryForm.css";

export const TrajectoryForm = () => {
    const [form, setForm] = useState<TrajectoryParams>({
        x0: 0,
        y0: 0,
        v0: 0,
        angle: 0,
        a: 0,
    });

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
                    name="v0"
                    placeholder="Initial Velocity, v0"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="angle"
                    placeholder="Launch Angle, θ"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="a"
                    placeholder="Initial acceleration, a"
                    onChange={handleChange}
                />

                <button onClick={handleVisualize}>Visualize</button>
                <button onClick={() => setParams(null)}>Save</button>
            </div>
            <div className="trajectory">
                <Canvas camera={{ position: [40, 40, 40], fov: 60 }}>
                    <ambientLight />
                    <pointLight position={[10, 10, 10]} />

                    {params && <Trajectory key={runId} {...params} />}

                    <axesHelper args={[50]} />
                    <gridHelper args={[100, 100, `red`, `gray`]} />
                    <AxisNumbers />

                    <OrbitControls />
                </Canvas>
            </div>
        </div>
    );
};
