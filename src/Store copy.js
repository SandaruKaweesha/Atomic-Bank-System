import { act } from "react";
import { createStore ,combineReducers} from "redux";

const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

const initialStateCustomer = {
  fullName: "",
  nationalId: "",
  createdAt: "",
};

const ACCOUNT_DEPOSIT = "account/deposit";
const ACCOUNT_WITHDRAW = "account/withdraw";
const ACCOUNT_REQUEST_LOAN = "account/requestLoan";
const ACCOUNT_PAY_LOAN = "account/payLoan";



const rootReducer=combineReducers({
    account: accountReducer,
    customer: customerReducer,
})
const store = createStore(rootReducer,);


function accountReducer(state = initialStateAccount, action) {
  switch (action.type) {
    case ACCOUNT_DEPOSIT:
      return { ...state, balance: state.balance + action.payload };
    case ACCOUNT_WITHDRAW:
      return { ...state, balance: state.balance - action.payload };

    case ACCOUNT_REQUEST_LOAN:
      if (state.loan > 0) return state;
      // LATER
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };

    case ACCOUNT_PAY_LOAN:
      return {
        ...state,
        balance: state.balance - state.loan,
        loan: 0,
        loanPurpose: "",
      };

    default:
      return state;
  }
}

// store.dispatch({type:"account/deposit", payload: 1000});
// console.log(store.getState());
// store.dispatch({type:"account/withdraw", payload: 800});
// console.log(store.getState());
// store.dispatch({type:"account/requestLoan", payload: {amount: 10000, purpose: "Buy a car"}});
// console.log(store.getState());
// store.dispatch({type:"account/payLoan"});
// console.log(store.getState());

function deposit(amount) {
    return { type: ACCOUNT_DEPOSIT, payload: amount };
}
function withdraw(amount) {
    return { type: ACCOUNT_WITHDRAW, payload: amount };
}
function requestLoan(amount, purpose) {
    return {
        type: ACCOUNT_REQUEST_LOAN,
        payload: { amount: amount, purpose: purpose },
    };
}
function payLoan() {
    return { type: ACCOUNT_PAY_LOAN };
}

store.dispatch(deposit(1000));
store.dispatch(deposit(500));
console.log(store.getState());
store.dispatch(withdraw(200));
console.log(store.getState());



// Create the  Customer Redux
function customerReducer(state = initialStateCustomer, action) {
    switch (action.type) {
        case "customer/createCustomer":
            return{
                ...state,
                fullName: action.payload.fullName,
                nationalId: action.payload.nationalId,
                createdAt: action.payload.createdAt,
            }
            
            case "account/updateName":
                return{
                    ...state,
                    fullName: action.payload.fullName,
                }
                default:
                    return state;
                }
                
            }
            
            
            
            function createCustomer(fullName, nationalId) {
                return {
                    type: "customer/createCustomer",
                    payload: {
                        fullName: fullName,
                        nationalId: nationalId,
                        createdAt: new Date().toISOString(),
                    },
                }
            };
            
            function updateName(fullName) {
                return {
        type: "account/updateName",
        payload: {
            fullName: fullName,
        },
    }
}



store.dispatch(createCustomer("John Doe", "123456789"));
console.log(store.getState());