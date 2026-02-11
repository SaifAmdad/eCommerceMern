import "./App.css";

import Index from "./routes/Index";

function App() {
  const geeting = "Welcome to Ecommerce MERN";

  return (
    <>
      <h1>{geeting}</h1>
      <Index />
    </>
  );
}

export default App;
