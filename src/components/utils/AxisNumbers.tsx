import { Html } from "@react-three/drei";

export const AxisNumbers = () => {
    const ticks = [];

    for (let i = -100; i <= 100; i += 2) {
        ticks.push(
            <Html key={i} position={[i, 0, 0]}>
                <div style={{ color: "white", fontSize: "12px" }}>{i}</div>
            </Html>,
        );

        ticks.push(
            <Html key={i} position={[0, 0, i]}>
                <div style={{ color: "white", fontSize: "12px" }}>{i}</div>
            </Html>,
        );

        if (i <= 0) continue;

        ticks.push(
            <Html key={i} position={[0, i, 0]}>
                <div style={{ color: "white", fontSize: "12px" }}>{i}</div>
            </Html>,
        );
    }

    return <>{ticks}</>;
};
