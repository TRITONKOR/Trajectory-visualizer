import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useState } from "react";
import type { Point } from "../../types/Trajectory";

export interface TrajectoryParams {
    x0: number;
    y0: number;
    v0: number;
    angle: number;
    a: number;
}

export interface TrajectoryProps extends TrajectoryParams {
    onPointsUpdate: (pts: Point[]) => void;
}

export const Trajectory = ({ onPointsUpdate, ...params }: TrajectoryProps) => {
    const [visibleCount, setVisibleCount] = useState(2);

    const fullPoints = useMemo(() => {
        const pts: Point[] = [];

        const angleRad = (params.angle * Math.PI) / 180;

        for (let t = 0; t <= 20; t += 0.1) {
            const x = params.x0 + params.v0 * Math.cos(angleRad) * t;
            const y =
                params.y0 +
                params.v0 * Math.sin(angleRad) * t -
                0.5 * params.a * t * t;

            console.log(
                `t: ${t.toFixed(1)}, x: ${x.toFixed(2)}, y: ${y.toFixed(2)}`,
            );

            pts.push({ x, y, t });
            if (y < 0) break;
        }

        return pts;
    }, [params.x0, params.y0, params.v0, params.angle, params.a]);

    useFrame(() => {
        setVisibleCount((prev) => {
            if (prev >= fullPoints.length) return prev;
            return prev + 1;
        });
    });

    useMemo(() => {
        onPointsUpdate(fullPoints);
    }, [fullPoints, onPointsUpdate]);

    const visiblePoints = fullPoints.slice(0, visibleCount);

    const visibleLinePoints = visiblePoints.map(
        (p) => [p.x, p.y, 0] as [number, number, number],
    );

    return (
        <>
            <Line points={visibleLinePoints} color="blue" lineWidth={3} />
        </>
    );
};
