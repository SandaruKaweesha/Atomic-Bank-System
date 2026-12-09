const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};


const ACCOUNT_DEPOSIT = "account/deposit";
const ACCOUNT_WITHDRAW = "account/withdraw";
const ACCOUNT_REQUEST_LOAN = "account/requestLoan";
const ACCOUNT_PAY_LOAN = "account/payLoan";



// Reducers Functions
export default function accountReducer(state = initialStateAccount, action) {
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



// Action Creators
export function deposit(amount) {
    return { type: ACCOUNT_DEPOSIT, payload: amount };
}
export function withdraw(amount) {
    return { type: ACCOUNT_WITHDRAW, payload: amount };
}
export function requestLoan(amount, purpose) {
    return {
        type: ACCOUNT_REQUEST_LOAN,
        payload: { amount: amount, purpose: purpose },
    };
}
export function payLoan() {
    return { type: ACCOUNT_PAY_LOAN };
}
