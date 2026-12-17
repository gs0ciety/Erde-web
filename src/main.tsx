import { Provider } from "react-redux";
import Erde from "./Components/App/Erde";
import { createRoot } from "react-dom/client";
import { store } from "./Store/Store";

//styles
import "./main.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

const root = createRoot(rootElement);

root.render(
  <Provider store={store}>
    <Erde />
  </Provider>
);
