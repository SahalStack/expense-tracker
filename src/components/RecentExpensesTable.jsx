import { Link } from "react-router-dom"
import ExpenseCard from "./ExpenseCard"

const RecentExpensesTable = ({ recentExpenses }) => {

	return (
		<div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
			<div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
				<h2 className="text-sm font-semibold text-zinc-900">Recent Expenses</h2>
				<Link to="/expenses" className="text-xs text-emerald-500 font-medium hover:text-emerald-600 transition-colors">
					View all
				</Link>
			</div>

			<ExpenseCard expenses={recentExpenses} type='recent' />
		</div>
	)
};

export default RecentExpensesTable;
