import { Canvas } from "@react-three/fiber";

const App = () => {
  return (
    <Canvas
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignContent: "center",
      }}
    >
      <h1>App</h1>
    </Canvas>
  );
};

export default App;
