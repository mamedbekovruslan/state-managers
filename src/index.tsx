import React from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import { MainApp } from "./apps/MainApp";
import reportWebVitals from "./reportWebVitals";

import { Provider } from "react-redux";
import { store } from "src/store";
import { loadContacts } from "src/features/contacts/thunks";
import { loadGroups } from "src/features/groups/thunks";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

// стартам асинхронную загрузку (имитация API)
store.dispatch<any>(loadContacts());
store.dispatch<any>(loadGroups());

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <MainApp />
    </Provider>
  </React.StrictMode>
);

reportWebVitals();
