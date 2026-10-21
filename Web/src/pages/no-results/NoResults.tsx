import { useNavigate } from "react-router-dom";
import { BlueButton } from "../../components";
import "./NoResults.css";

interface NoResultsProps {
	title?: string;
	message?: string;
}

const NoResults = ({
	title = "No hay resultados que coincidan con tu búsqueda",
	message = "¿Estás seguro de que la página que tratás de acceder existe?",
}: NoResultsProps) => {
	const navigate = useNavigate();

	return (
		<div className="no-results-wrapper">
			<div className="no-results-card">
				<div className="no-results-icon">🔍</div>
				<h2 className="no-results-title">{title}</h2>
				<p className="no-results-message">{message}</p>
				<BlueButton
					variant="primary"
					size="full-width"
					className="mt-10"
					onClick={() => navigate("/")}
				>
					Volver al Inicio
				</BlueButton>
			</div>
		</div>
	);
};

export default NoResults;
