import { applyMiddleware,createStore ,combineReducers} from "redux";
import {thunk} from "redux-thunk";
import { composeWithDevTools } from "@redux-devtools/extension";

import accountReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/cutomerSlice";




const rootReducer=combineReducers({
    account: accountReducer,
    customer: customerReducer,
})  
// In here we are using composeWithDevTools to enable Redux DevTools Extension in the browser for debugging purposes. It allows us to inspect the state changes and actions dispatched in our Redux store.  
const store = createStore(rootReducer,composeWithDevTools(applyMiddleware(thunk)));

export default store;