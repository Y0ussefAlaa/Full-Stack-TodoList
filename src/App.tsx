import { RouterProvider } from "react-router-dom";
import "./App.css";
import { Toaster } from "react-hot-toast";
import router from "./routes";
function App() {
  return (
    <>
      <RouterProvider router={router} />

      <Toaster
        toastOptions={{
          duration: 2000,
        }}
      />
    </>
  );
}

export default App;
