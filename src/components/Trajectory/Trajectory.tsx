import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useState } from "react";
import type { Point } from "../../types/Trajectory";

export interface TrajectoryParams {
    x0: number;
    y0: number;
    z0: number;
    m: number;
    v0: number;
    theta: number;
    phi: number;
    k: number;
}

export interface TrajectoryProps extends TrajectoryParams {
    onPointsUpdate: (pts: Point[]) => void;
}

export const Trajectory = ({ onPointsUpdate, ...params }: TrajectoryProps) => {
    const [visibleCount, setVisibleCount] = useState(2);

    const fullPoints = useMemo(() => {
        const pts: Point[] = [];

        const thetaRad = (params.theta * Math.PI) / 180;
        const phiRad = (params.phi * Math.PI) / 180;

        const vx = params.v0 * Math.cos(thetaRad) * Math.cos(phiRad);
        const vz = params.v0 * Math.cos(thetaRad) * Math.sin(phiRad);
        const vy = params.v0 * Math.sin(thetaRad);

        for (let t = 0; t <= 20; t += 0.1) {
            const x =
                params.x0 +
                (params.m / params.k) *
                    vx *
                    (1 - Math.exp((-params.k * t) / params.m));

            const y =
                params.y0 +
                (params.m / params.k) *
                    (vy + (params.m * 9.8) / params.k) *
                    (1 - Math.exp((-params.k * t) / params.m)) -
                (params.m * 9.8 * t) / params.k;

            const z =
                params.z0 +
                (params.m / params.k) *
                    vz *
                    (1 - Math.exp((-params.k * t) / params.m));

            pts.push({ x, y, z, t });
            if (y < 0) break;
        }

        return pts;
    }, [
        params.x0,
        params.y0,
        params.z0,
        params.v0,
        params.theta,
        params.phi,
        params.k,
        params.m,
    ]);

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
        (p) => [p.x, p.y, p.z] as [number, number, number],
    );

    return (
        <>
            <Line points={visibleLinePoints} color="blue" lineWidth={3} />
        </>
    );
};
