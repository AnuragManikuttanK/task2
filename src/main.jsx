import { StrictMode } from 'react'
import React from 'react'
import ReactDom from 'react-dom/client'
import {Provider} from 'react-redux'
import './index.css'
import App from './App.jsx'
import store from './store.js'


ReactDom.createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Provider store={store}>
        <App/>
      </Provider>
 </StrictMode>
);