import { Line } from "@react-three/drei";
import type { Point } from "../../types/Trajectory";

export const TrajectoryStatic = ({ points }: { points: Point[] }) => {
    const linePoints = points.map((p): [number, number, number] => [
        p.x,
        p.y,
        0,
    ]);

    return <Line points={linePoints} color="gray" lineWidth={2} />;
};
