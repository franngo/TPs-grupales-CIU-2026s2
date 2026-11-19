import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '@/styles/components-styles/productDetails.style';

interface ProductQuestionsProps {
    questions: any[];
    newQuestion: string;
    setNewQuestion: (text: string) => void;
    onAskQuestion: () => void;
    answers: { [key: string]: string };
    setAnswers: React.Dispatch<React.SetStateAction<{ [key: string]: string }>>;
    onAnswerQuestion: (questionId: string) => void;
    isAuthenticated: boolean;
    user: any;
    productOwner: any;
}

const ProductQuestions = ({
                              questions,
                              newQuestion,
                              setNewQuestion,
                              onAskQuestion,
                              answers,
                              setAnswers,
                              onAnswerQuestion,
                              isAuthenticated,
                              user,
                              productOwner,
                          }: ProductQuestionsProps) => {
    const isOwner = Boolean(
        isAuthenticated &&
        user?.id &&
        productOwner?.id &&
        String(user.id) === String(productOwner.id)
    );

    return (
        <View style={styles.whiteCard}>
            <Text style={styles.sectionTitle}>Preguntas</Text>

            {!isOwner && (
                <View style={styles.askBox}>
                    <TextInput
                        style={styles.askInput}
                        placeholder="Escribe tu pregunta..."
                        placeholderTextColor="#999"
                        value={newQuestion}
                        onChangeText={setNewQuestion}
                        multiline
                    />
                    <TouchableOpacity style={styles.askBtn} onPress={onAskQuestion}>
                        <Text style={styles.askBtnText}>Preguntar</Text>
                    </TouchableOpacity>
                </View>
            )}

            <Text style={styles.sectionTitle}>Últimas preguntas</Text>

            {questions && questions.length > 0 ? (
                questions.map((q: any) => (
                    <View key={q.id || Math.random()} style={styles.questionItem}>
                        <Text style={styles.qText}>{q.text}</Text>

                        {q.response ? (
                            <View style={styles.answerBox}>
                                <Text style={styles.answerIcon}>↳</Text>
                                <Text style={styles.aText}>{q.response}</Text>
                            </View>
                        ) : isOwner ? (
                            <View style={styles.replyBox}>
                                <Text style={styles.answerIcon}>↳</Text>
                                <TextInput
                                    style={styles.replyInput}
                                    placeholder="Responder..."
                                    value={answers[q.id] || ''}
                                    onChangeText={(text) => setAnswers((prev) => ({ ...prev, [q.id]: text }))}
                                />
                                <TouchableOpacity style={styles.replyBtn} onPress={() => onAnswerQuestion(q.id)}>
                                    <Text style={styles.replyBtnText}>Responder</Text>
                                </TouchableOpacity>
                            </View>
                        ) : null}
                    </View>
                ))
            ) : (
                <Text style={styles.noQuestions}>No hay preguntas para este producto</Text>
            )}
        </View>
    );
};

export default ProductQuestions;