import { useContext } from "react";
import { mainContext } from "./context/Main-context";
import Body from "./components/body";

function App() {
  const contexto = useContext(mainContext);

  if (!contexto) return null; // ou um fallback

  return (
    <div>
      <Body></Body>
    </div>
  );
}

export default App;
