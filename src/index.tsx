import React from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import { MainApp } from "./apps/MainApp";
import reportWebVitals from "./reportWebVitals";
import { rootStore, StoreContext } from "./store";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

rootStore.contactsStore.loadContacts();
rootStore.groupsStore.loadGroups();

root.render(
  <React.StrictMode>
    <StoreContext.Provider value={rootStore}>
      <MainApp />
    </StoreContext.Provider>
  </React.StrictMode>
);

reportWebVitals();
