import { applyMiddleware, createStore, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import { composeWithDevTools } from "@redux-devtools/extension";

import accountReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/cutomerSlice";

// Mordern way of the Redux store configuration is to use configureStore from @reduxjs/toolkit, which automatically sets up the store with good defaults and includes useful middleware like redux-thunk. However, if you want to stick with the traditional createStore approach, you can do so as shown below.
import { configureStore } from "@reduxjs/toolkit";


// Mordern way of configuration 
const store = configureStore({
  reducer: {
    account: accountReducer,
    customer: customerReducer,
  },
});

export default store;
