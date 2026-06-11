import { useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { addExpense } from '../features/expenses/expenseSlice'
import { capitalize, categories } from "../utils/helper";

const ExpenseForm = () => {

	const dispatch = useDispatch();
	const navigate = useNavigate();

	const [formData, setFormData] = useState({
		title: '',
		amount: "",
		category: "",
		date: "",
	});

	function handleChange(e) {
		e.preventDefault();
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		})
	};

	function handleSubmit(e) {
		e.preventDefault();
		if (!formData.title || !formData.amount || !formData.category || !formData.date) {
			toast.error("Please fill all required fields");
			return
		};

		dispatch(
			addExpense({
				...formData,
				amount: Number(formData.amount),
			})
		);
		setFormData({
			title: "",
			amount: "",
			category: "",
			date: "",
		});
		toast.success('Expense Added!');
		navigate('/expenses');
	}

	return (
		<main className="min-h-dvh bg-zinc-50">
			<div className="max-w-xl mx-auto px-4 sm:px-6 py-8">

				{/* Page Title */}
				<div className="mb-6">
					<h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">Add Expense</h1>
					<p className="text-sm text-zinc-400 mt-0.5">Fill in the details below</p>
				</div>

				{/* Card */}
				<div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8">
					<form className="space-y-5" onSubmit={handleSubmit}
					>

						{/* Title */}
						<div className="space-y-1.5">
							<label className="text-sm font-medium text-zinc-700">Title</label>
							<input
								type="text"
								name="title"
								value={capitalize(formData.title)}
								onChange={handleChange}
								placeholder="e.g. Pizza, Bus Ticket"
								className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
							/>
						</div>

						{/* Amount */}
						<div className="space-y-1.5">
							<label className="text-sm font-medium text-zinc-700">Amount</label>
							<div className="relative">
								<span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 font-medium">₹</span>
								<input
									type="number"
									name="amount"
									placeholder="0.00"
									value={formData.amount}
									onChange={handleChange}
									className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-800 placeholder:text-zinc-400 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition"
								/>
							</div>
						</div>

						{/* Category */}
						<div className="space-y-1.5">
							<label className="text-sm font-medium text-zinc-700">Category</label>
							<select className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition appearance-none cursor-pointer"
								name="category"
								value={formData.category}
								onChange={handleChange}>
								<option value="">Select Category</option>
								{categories.map((category) => (
									<option key={category} value={category}>{category}</option>
								))}
							</select>
						</div>

						{/* Date */}
						<div className="space-y-1.5">
							<label className="text-sm font-medium text-zinc-700">Date</label>
							<input
								type="date"
								id="date"
								value={formData.date}
								onChange={handleChange}
								name="date"
								max={new Date().toISOString().split("T")[0]}
								className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition cursor-pointer"
							/>
						</div>

						{/* Submit */}
						<button
							type="submit"
							className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white text-sm font-semibold tracking-wide transition-all duration-150 mt-2"
						>
							Add Expense
						</button>

					</form>
				</div>

			</div>
		</main>
	)
}

export default ExpenseForm