import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./lib/store";
import { BrowserRouter } from "react-router-dom"; // ✅ Required
import "./index.css"; // ✅ Import global styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        {" "}
        {/* ✅ Wrap App */}
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
