export interface TrajectoryCordsProps {
    pts: { x: number; y: number; z: number; t: number }[];
}

export const TrajectoryCords = ({ pts }: TrajectoryCordsProps) => {
    return (
        <>
            {pts.map((p, i) => (
                <div key={i}>
                    t: {p.t.toFixed(1)} | ({p.x.toFixed(1)}, {p.y.toFixed(1)},{" "}
                    {p.z.toFixed(1)})
                </div>
            ))}
        </>
    );
};
