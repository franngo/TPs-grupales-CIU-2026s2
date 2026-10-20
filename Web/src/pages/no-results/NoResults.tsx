import { useNavigate } from "react-router-dom";
import { BlueButton } from "../../components";
import "./NoResults.css";

interface NoResultsProps {
	title?: string;
	message?: string;
}

const NoResults = ({
	title = "No hay publicaciones que coincidan con tu búsqueda",
	message = "Revisá la ortografía de la palabra o intentá navegar usando el menú de categorías.",
}: NoResultsProps) => {
	const navigate = useNavigate();

	return (
		<div className="no-results-wrapper">
			<div className="no-results-card">
				<div className="no-results-icon">🔍</div>
				<h2 className="no-results-title">{title}</h2>
				<p className="no-results-message">{message}</p>
				<BlueButton
					variant="no-results"
					onClick={() => navigate("/")}
				>
					Volver al Inicio
				</BlueButton>
			</div>
		</div>
	);
};

export default NoResults;
