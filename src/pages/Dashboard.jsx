import ExpenseButton from "../components/ExpenseButton"
import DashboardStatsCard from "../components/DashboardStatsCard"
import DashboardTitle from "../components/DashboardTitle"
import RecentExpensesTable from "../components/RecentExpensesTable"
import { getCurrentMonthSpending, getTopSpendingCategory, getTotalSpent, getTotalTransactions } from "../utils/helper"
import { useSelector } from "react-redux"

const Dashboard = () => {

	const expenses = useSelector((state) => state.expenses.expenses);

	const totalSpend = getTotalSpent(expenses);
	const monthlySpending = getCurrentMonthSpending(expenses);
	const transactions = getTotalTransactions(expenses);
	const topSpendingCategory = getTopSpendingCategory(expenses);

	const recentExpenses = expenses.slice(-5).reverse();;

	return (
		<main className="min-h-dvh bg-zinc-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
				<DashboardTitle />
				<DashboardStatsCard
					totalSpend={totalSpend}
					monthlySpending={monthlySpending}
					transactions={transactions}
					topSpendingCategory={topSpendingCategory}
				/>
				<RecentExpensesTable recentExpenses={recentExpenses} />
				<ExpenseButton to='/add-expenses' label='+ Add Expenses' type='add' />
				<ExpenseButton to='/expenses' label='View Expenses' type='view' />
			</div>
		</main>
	)
}

export default Dashboard;
