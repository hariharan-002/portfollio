import "./App.css";
import AppCopy from "./AppCopy";
import SplashCursor from "/src/util/LiquidEther";

function App() {
  return (
    <div className="w-screen h-screen bg-black">
      <SplashCursor />
      <div className="z-50">
        <AppCopy />
      </div>
    </div>
  );
}

export default App;
