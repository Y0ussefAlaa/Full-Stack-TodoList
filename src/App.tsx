import "./App.css";
import Login from "./Pages/Login";
import { Toaster } from "react-hot-toast";
// import Register from "./Pages/Register";
function App() {
  return (
    <>
      <Login />
      <Toaster
        toastOptions={{
          duration: 2000,
        }}
      />
    </>
  );
}

export default App;
