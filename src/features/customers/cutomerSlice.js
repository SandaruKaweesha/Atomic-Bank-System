const initialStateCustomer = {
  fullName: "",
  nationalId: "",
  createdAt: "",
};

// Create the  Customer Redux
export default function customerReducer(state = initialStateCustomer, action) {
  switch (action.type) {
    
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalId: action.payload.nationalId,
        createdAt: action.payload.createdAt,
      };

    case "account/updateName":
      return {
        ...state,
        fullName: action.payload.fullName,
      };

    default:
      return state;
  }
}



// Fucntions 
export function createCustomer(fullName, nationalId) {
  return {
    type: "customer/createCustomer",
    payload: {
      fullName: fullName,
      nationalId: nationalId,
      createdAt: new Date().toISOString(),
    },
  };
}

export function updateName(fullName) {
  return {
    type: "account/updateName",
    payload: {
      fullName: fullName,
    },
  };
}
