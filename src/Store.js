import { createStore ,combineReducers} from "redux";
import thunk from "redux-thunk";

import accountReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/cutomerSlice";


const rootReducer=combineReducers({
    account: accountReducer,
    customer: customerReducer,
})
const store = createStore(rootReducer);

export default store;