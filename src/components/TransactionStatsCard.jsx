const TransactionStatsCard = ({ item }) => {
	const { name, stats, description } = item;
	return (
		<div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-1">
			<p className="text-xs font-medium text-zinc-400 uppercase tracking-widest">{name}</p>
			<p className="text-3xl font-semibold text-zinc-900 tracking-tight">{stats}</p>
			<p className="text-xs text-zinc-400">{description}</p>
		</div>
	)
}

export default TransactionStatsCard
