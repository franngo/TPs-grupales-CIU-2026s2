import { object , string } from 'yup';

export const addOrAnswerQuestionBodySchema = object({
    text: string().required('El texto es obligatorio')
}).noUnknown(true).strict();