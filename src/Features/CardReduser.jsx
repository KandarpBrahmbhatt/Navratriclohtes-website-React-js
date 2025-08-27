import { items } from "../Components/Alldata"

const CartReducer = (state, action) => {
    switch (action.type) {
        case "Add":
            const exist = state.find(item => item.id === action.product.id);
            if (exist) {
                return state.map(item =>
                    item.id === action.product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...state, { ...action.product, quantity: 1 }];

        case "Remove":
            return state.filter(item => item.id !== action.id);

        case "Increase":
            return state.map(item =>
                item.id === action.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

        case "Decrease":
            return state.map(item =>
                item.id === action.id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            );

        default:
            return state;
    }
}

export default CartReducer