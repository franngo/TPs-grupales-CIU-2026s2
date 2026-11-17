import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/productDetails.style';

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
  return (
    <View style={styles.whiteCard}>
      <Text style={styles.sectionTitle}>Preguntas</Text>
      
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
      
      <Text style={styles.sectionTitle}>Ultimas preguntas</Text>
      
      {questions && questions.length > 0 ? (
        questions.map((q: any) => (
          <View key={q.id || Math.random()} style={styles.questionItem}>
            <Text style={styles.qText}>{q.text}</Text>
            
            {q.answer ? (
              <View style={styles.answerBox}>
                <Text style={styles.answerIcon}>↳</Text>
                <Text style={styles.aText}>{q.answer}</Text>
              </View>
            ) : (
              isAuthenticated && user && productOwner && user.id === productOwner.id ? (
                <View style={styles.replyBox}>
                  <Text style={styles.answerIcon}>↳</Text>
                  <TextInput 
                    style={styles.replyInput}
                    placeholder="Answer"
                    value={answers[q.id] || ''}
                    onChangeText={(text) => setAnswers(prev => ({ ...prev, [q.id]: text }))}
                  />
                  <TouchableOpacity style={styles.replyBtn} onPress={() => onAnswerQuestion(q.id)}>
                    <Text style={styles.replyBtnText}>Responder</Text>
                  </TouchableOpacity>
                </View>
              ) : null
            )}
          </View>
        ))
      ) : (
        <Text style={styles.noQuestions}>No hay preguntas para este producto</Text>
      )}
    </View>
  );
};

export default ProductQuestions;