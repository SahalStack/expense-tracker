// Total number of Transactions
export function getTotalTransactions(expenses) {
	return expenses.length;
}

// Total Spent
export function getTotalSpent(expenses) {
	return expenses.reduce(
		(sum, expense) => sum + Number(expense.amount),
		0
	);
}

// Current Month Spending
export function getCurrentMonthSpending(expenses) {
	const currentMonth = new Date().getMonth();
	const currentYear = new Date().getFullYear();

	return expenses
		.filter((expense) => {
			const date = new Date(expense.date);

			return (
				date.getMonth() === currentMonth &&
				date.getFullYear() === currentYear
			);
		})
		.reduce(
			(sum, expense) => sum + Number(expense.amount),
			0
		);
}

// Top Spending Category
export function getTopSpendingCategory(expenses) {
	if (!expenses.length) return "N/A";

	const categoryTotals = {};

	expenses.forEach((expense) => {
		categoryTotals[expense.category] =
			(categoryTotals[expense.category] || 0) +
			Number(expense.amount);
	});

	return Object.keys(categoryTotals).reduce((a, b) =>
		categoryTotals[a] > categoryTotals[b] ? a : b
	);
}


export function capitalize(word) {
	if (!word) return "";
	return word.charAt(0).toUpperCase() + word.slice(1);
}

export const categories = [
	"Food", "Travel", "Shopping", "Bills",
	"Entertainment", "Healthcare", "Education",
	"Personal Care", "Savings", "Other",
];

export const categoryColor = {
	Food: "bg-emerald-50 text-emerald-600",
	Travel: "bg-blue-50 text-blue-500",
	Shopping: "bg-pink-50 text-pink-500",
	Bills: "bg-red-50 text-red-500",
	Entertainment: "bg-purple-50 text-purple-500",
	Healthcare: "bg-cyan-50 text-cyan-600",
	Education: "bg-yellow-50 text-yellow-600",
	"Personal Care": "bg-orange-50 text-orange-500",
	Savings: "bg-teal-50 text-teal-600",
	Other: "bg-zinc-100 text-zinc-500",
}
