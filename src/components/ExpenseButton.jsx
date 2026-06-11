import { Link } from "react-router-dom"

const ExpenseButton = ({ type, to, label }) => {

	const addButtonStyle = "md:hidden fixed bottom-12 right-6 z-50 flex items-center gap-2 px-5 py-3  rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-[0.95] text-white text-sm font-semibold shadow-lg shadow-emerald-200 transition-all duration-150";

	const showButtonStyle = "md:hidden fixed bottom-6 right-6 z-50 flex items-center gap-2 px-7 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-900 active:scale-[0.95] text-white text-sm font-semibold shadow-lg shadow-zinc-300 transition-all duration-150"

	return (
		<Link
			to={to}
			className={type === "add" ? addButtonStyle : showButtonStyle}
		>
			{label === "View Expenses" && (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					className="bi bi-eye"
					viewBox="0 0 16 16"
				>
					<path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
					<path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
				</svg>
			)}

			{label}
		</Link>
	);
}

export default ExpenseButton;