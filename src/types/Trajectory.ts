import type { TrajectoryParams } from "../components/Trajectory/Trajectory";

export type Point = {
    x: number;
    y: number;
    z: number;
    t: number;
};

export type SavedTrajectory = {
    id: number;
    params: TrajectoryParams;
    points: Point[];
};
