import React from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import { MainApp } from "./apps/MainApp";
import reportWebVitals from "./reportWebVitals";

import { Provider } from "react-redux";
import { store } from "src/store";
import { loadContacts } from "./features/contacts/reducer";
import { loadGroups } from "./features/groups/reducer";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

// Запускаем асинхронную загрузку
store.dispatch(loadContacts());
store.dispatch(loadGroups());

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <MainApp />
    </Provider>
  </React.StrictMode>
);

reportWebVitals();
