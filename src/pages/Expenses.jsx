import { useSelector } from "react-redux";
import ExpenseCard from "../components/ExpenseCard"
import { getTotalSpent } from "../utils/helper";

const Expenses = () => {

	const expenses = useSelector((state) => state.expenses.expenses);
	const allExpenses = [...expenses].reverse();
	const total = getTotalSpent(expenses);

	return (
		<main className="min-h-dvh bg-zinc-50">
			<div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">

				<div className="flex items-end justify-between mx-4">
					<div>
						<h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">All Expenses</h1>
						<p className="text-sm text-zinc-400 mt-0.5">{expenses.length} transactions recorded</p>
					</div>
					<div className="text-right">
						<p className="text-xs text-zinc-400 uppercase tracking-widest font-medium">Total</p>
						<p className="text-xl font-semibold text-red-500 tracking-tight">
							₹{total.toLocaleString("en-IN")}
						</p>
					</div>
				</div>

				<div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
					<ExpenseCard expenses={allExpenses} type='all' />
				</div>

			</div>
		</main>
	)
};

export default Expenses