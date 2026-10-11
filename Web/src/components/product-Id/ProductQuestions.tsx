import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import type { Usuario } from "../../types/types";
// Si Question no está exportado en types, decláralo o expórtalo.
import type { Question } from "../../types/types";
import { askQuestion, answerQuestion } from "../../services/api/product.service";


interface ProductQuestionsProps {
	productId: string;
	user: Usuario | null;
	isOwner: boolean;
	initialQuestions?: Question[];
}

const ProductQuestions = ({ productId, user, isOwner, initialQuestions = [] }: ProductQuestionsProps) => {
	const [questions, setQuestions] = useState<Question[]>(initialQuestions);
	const [newQuestion, setNewQuestion] = useState("");
	const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

	// Si las preguntas iniciales cambian (ej. se recarga el producto), actualizamos el estado
	useEffect(() => {
		setQuestions(initialQuestions);
	}, [initialQuestions]);

	const handleAskQuestion = async () => {
		if (!user) {
			toast.info("Debes iniciar sesión para preguntar.");
			return;
		}
		if (!newQuestion.trim()) return;

		try {
			const response = await askQuestion(productId, newQuestion);
			// Como el backend devuelve el ProductDTO actualizado, extraemos las preguntas de ahí
			if (response.data && response.data.questions) {
				setQuestions(response.data.questions);
			}
			toast.success("Pregunta enviada exitosamente");
			setNewQuestion("");
		} catch (error) {
			console.error(error);
			toast.error("Error al enviar la pregunta");
		}
	};

	const handleReply = async (questionId: string) => {
		const answer = replyText[questionId];
		if (!answer || !answer.trim()) return;

		try {
			const response = await answerQuestion(productId, questionId, answer);
			// Actualizamos la lista con el ProductDTO devuelto
			if (response.data && response.data.questions) {
				setQuestions(response.data.questions);
			}
			toast.success("Respuesta enviada");
			setReplyText((prev) => ({ ...prev, [questionId]: "" }));
		} catch (error) {
			console.error(error);
			toast.error("Error al enviar la respuesta");
		}
	};

	return (
		<div className="product-section card-box questions-section">
			<h2>Preguntas</h2>

			<div className="ask-box">
				<textarea
					placeholder="Escribe tu pregunta..."
					value={newQuestion}
					onChange={(e) => setNewQuestion(e.target.value)}
					disabled={!user || isOwner}
				></textarea>
				<div className="ask-actions">
					<button className="btn-primary" onClick={handleAskQuestion} disabled={!user || isOwner}>
						Preguntar
					</button>
				</div>
			</div>

			<div className="questions-list">
				<h3>Últimas preguntas</h3>
				{questions.length === 0 ? (
					<p className="no-questions">Este producto no tiene preguntas.</p>
				) : (
					questions.map((q) => (
						<div key={q.id} className="question-item">
							<p className="q-text">{q.text}</p>
							
							{q.answer ? (
								<div className="a-text">
									<span className="reply-icon">↳</span> {q.answer}
								</div>
							) : (
								isOwner && (
									<div className="reply-box">
										<span className="reply-icon">↳</span>
										<input
											type="text"
											placeholder="Responder..."
											value={replyText[q.id] || ""}
											onChange={(e) => setReplyText({ ...replyText, [q.id]: e.target.value })}
										/>
										<button className="btn-primary small" onClick={() => handleReply(q.id)}>
											Responder
										</button>
									</div>
								)
							)}
						</div>
					))
				)}
			</div>
		</div>
	);
};

export default ProductQuestions;