import * as ReactDOMClient from "react-dom/client";
import {App} from "@/view/app/app.view";
import ResetCSS from "@/styles/reset-styles";

const container = document.querySelector("#root") as HTMLDivElement;
const root = ReactDOMClient.createRoot(container);
root.render(
  <>
    <App />
    <ResetCSS />
  </>
);