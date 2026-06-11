// Navbar.jsx
import { useState } from "react"
import { Link } from "react-router-dom"
import CustomNavLink from "../ui/NavLink"

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false)

	const Navlinks = [
		{ to: "/", label: "Dashboard" },
		{ to: "/add-expenses", label: "Add Expense" },
		{ to: "/expenses", label: "Expenses" },
	]

	return (
		<nav className="bg-white border-b border-zinc-200 sticky top-0 z-50">
			<div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

				<Link className="text-zinc-900 font-semibold text-lg tracking-tight" to='/'>Expense<span className="text-emerald-500">Tracker</span></Link>

				<ul className="hidden md:flex items-center gap-1">
					{Navlinks.map(({ to, label }) => (
						<li key={to}>
							<CustomNavLink to={to} label={label} />
						</li>
					))}
				</ul>

				{/* <button
					onClick={() => setIsOpen(!isOpen)}
					className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 group"
				>
					<span className={`block h-0.5 bg-zinc-600 transition-all duration-300 ${isOpen ? "w-5 rotate-45 translate-y-2" : "w-5"}`} />
					<span className={`block h-0.5 bg-zinc-600 transition-all duration-300 ${isOpen ? "opacity-0 w-0" : "w-4"}`} />
					<span className={`block h-0.5 bg-zinc-600 transition-all duration-300 ${isOpen ? "w-5 -rotate-45 -translate-y-2" : "w-5"}`} />
				</button> */}
			</div>

			<div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-48 border-t border-zinc-100" : "max-h-0"}`}>
				<ul className="flex flex-col px-4 py-3 gap-2">
					{Navlinks.map(({ to, label }) => (
						<li key={to}>
							<CustomNavLink to={to} label={label} onClick={() => setIsOpen(false)} />
						</li>
					))}
				</ul>
			</div>
		</nav>
	)
}

export default Navbar