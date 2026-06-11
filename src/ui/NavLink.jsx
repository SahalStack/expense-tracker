import { NavLink } from "react-router-dom";

const CustomNavLink = ({ to, label, onClick }) => {

	const baseStyle = `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 `

	const activeClass = baseStyle +
		"bg-emerald-50 text-emerald-600";

	const inactiveClass = baseStyle +
		"text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100";

	return (
		<NavLink
			to={to}
			onClick={onClick}
			className={({ isActive }) =>
				isActive ? activeClass : inactiveClass
			}
		>
			{label}
		</NavLink>
	);
};

export default CustomNavLink;