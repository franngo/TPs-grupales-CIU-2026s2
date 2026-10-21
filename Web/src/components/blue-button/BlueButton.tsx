import React from "react";
import "./BlueButton.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary" | "danger" | "auth" | "purchase" | "noResults" | "link";
	size?: "small" | "medium" | "full-width";
	className?: string;
}

const BlueButton = ({ variant = "primary", size = "medium", className = "", children, ...props }: ButtonProps) => {

	const variantClass = {
		primary: "btn-primary",
		secondary: "btn-secondary",
		danger: "btn-danger",
		auth: "auth-submit-btn",
		purchase: "purchase-submit-button",
		noResults: "no-results-btn",
		link: "btn-link",
	}[variant];

	const combinedClasses = [variantClass, size, className]
		.filter(Boolean)
		.join(" ");

	return (
		<button className={combinedClasses} {...props}>
			{children}
		</button>
	);
};

export default BlueButton;