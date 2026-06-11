import TransactionStatsCard from "./TransactionStatsCard"

const DashboardStatsCard = ({ totalSpend, monthlySpending, transactions, topSpendingCategory }) => {

	const stats = {
		totalAmount: totalSpend,
		totalTransactions: transactions,
		topSpendingCategory: topSpendingCategory,
		currentMonthSpending: monthlySpending,
	}

	const statsDetails = [
		{ id: 1, name: 'Total Spent', stats: stats.totalAmount, description: 'All time' },
		{ id: 2, name: `This Month's Spending`, stats: stats.currentMonthSpending, description: 'Current month total' },
		{ id: 3, name: 'Transactions', stats: stats.totalTransactions, description: 'Total entries' },
		{ id: 4, name: 'Top Spending Category', stats: stats.topSpendingCategory, description: 'Highest expense category' },
	]

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
			{statsDetails.map((item) => <TransactionStatsCard key={item.id} item={item} />)}
		</div>
	)
}

export default DashboardStatsCard
