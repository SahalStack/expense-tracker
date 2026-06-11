import { useDispatch } from 'react-redux'
import { categoryColor } from '../utils/helper'
import { deleteExpense } from '../features/expenses/expenseSlice';
import toast from 'react-hot-toast';

const ExpenseCard = ({ expenses, type }) => {

	const dispatch = useDispatch();

	return (
		<ul className="divide-y divide-zinc-100">
			{expenses.map((expense) => (
				<li
					key={expense.id}
					className="flex items-center justify-between px-4 sm:px-6 py-4 hover:bg-zinc-50 transition-colors"
				>
					{/* Left */}
					<div className="flex sm:flex-row flex-col sm:items-center items-start gap-1 sm:gap-4 min-w-0">

						{/* Category Badge */}
						<span className={`shrink-0 w-28 text-center text-xs font-medium px-2.5 py-1 rounded-full ${categoryColor[expense.category] ?? "bg-zinc-100 text-zinc-500"}`}>
							{expense.category}
						</span>

						{/* Title + Date */}
						<div className="min-w-0 pl-5">
							<p className="text-sm font-medium text-zinc-800 truncate">{expense.title}</p>
							<p className="text-xs text-zinc-400">{expense.date}</p>
						</div>

					</div>

					{/* Right — Amount + Delete */}
					<div className="flex items-center gap-3 shrink-0 ml-4">
						<span className="text-sm font-semibold text-red-500">
							- ₹{Number(expense.amount).toLocaleString("en-IN")}
						</span>

						{type == 'all' && <button
							onClick={() => {
								dispatch(deleteExpense(expense.id))
								toast.success("Expense Deleted!");
							}}
							className="w-7 h-7 flex items-center justify-center rounded-lg text-zinc-300 hover:text-red-500 hover:bg-red-50 transition-colors duration-150"
						>
							✕
						</button>}
					</div>
				</li>
			))}
		</ul>
	)
}

export default ExpenseCard
