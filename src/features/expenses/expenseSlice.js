import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
	expenses: JSON.parse(localStorage.getItem("expenses")) || [],
};

const expenseSlice = createSlice({
	name: "expense",
	initialState,

	reducers: {
		addExpense: {
			reducer(state, action) {
				state.expenses.push(action.payload);

				localStorage.setItem(
					"expenses",
					JSON.stringify(state.expenses)
				);
			},

			prepare(expenseData) {
				return {
					payload: {
						id: nanoid(),
						...expenseData,
					},
				};
			},
		},

		deleteExpense(state, action) {
			state.expenses = state.expenses.filter(
				(expense) => expense.id !== action.payload
			);

			localStorage.setItem(
				"expenses",
				JSON.stringify(state.expenses)
			);
		},
	},
});

export const { addExpense, deleteExpense } = expenseSlice.actions;
export default expenseSlice.reducer;