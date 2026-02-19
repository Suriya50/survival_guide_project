import LoginPrompt from "./components/LoginPrompt";
import Navbar from "./components/Navbar";
import Navroutings from "./Routess/Navroutings";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Navroutings />
      <LoginPrompt/>
    </div>
  );
}

export default App;
