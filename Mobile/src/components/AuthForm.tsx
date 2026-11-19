import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import type { FormField } from '@/types/types';
import { styles } from '@/styles/components-styles/authForm.style';
import { colors } from '@/constants/colors';

interface AuthFormProps {
    title: string;
    fields: FormField[];
    onSubmit: () => void;
    submitText: string;
    globalError?: string;
    bottomLink?: {
        text: string;
        onClick: () => void;
    };
    loading?: boolean;
}

const AuthForm = ({
    title,
    fields,
    onSubmit,
    submitText,
    globalError,
    bottomLink,
    loading = false
}: AuthFormProps) => {

    return (
        <KeyboardAvoidingView style={{ flex: 1,backgroundColor: colors.surface  }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <View style={styles.card}>
                            <Text style={styles.title}>{title}</Text>
                            {fields.map((field) => (
                                <View key={field.id} style={styles.inputGroup}>
                                    <Text style={styles.label}>{field.label}</Text>
                                    <TextInput
                                        style={[styles.input, field.error ? styles.inputError : null]}
                                        placeholder={field.placeholder}
                                        placeholderTextColor={colors.surfaceContainerAlternative}
                                        value={field.value}
                                        onChangeText={field.onChange}
                                        secureTextEntry={field.type === 'password'}
                                        keyboardType={
                                            field.type === 'email'
                                                ? 'email-address'
                                                : 'default'
                                        }
                                        autoCapitalize={
                                            field.type === 'email' ? 'none' : 'sentences'
                                        }
                                    />
                                    {field.error ? (
                                        <Text style={styles.errorText}>
                                            {field.error}
                                        </Text>
                                    ) : null}
                                </View>
                            ))}
                            {globalError ? (
                                <Text style={styles.globalError}>
                                    {globalError}
                                </Text>
                            ) : null}
                            <TouchableOpacity style={styles.button} onPress={onSubmit} disabled={loading}>
                                <Text style={styles.buttonText}>
                                    {loading ? 'Cargando...' : submitText}
                                </Text>
                            </TouchableOpacity>
                            {bottomLink ? (
                                <TouchableOpacity onPress={bottomLink.onClick}>
                                    <Text style={styles.bottomLink}>
                                        {bottomLink.text}
                                    </Text>
                                </TouchableOpacity>
                            ) : null}
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
    );
};

export default AuthForm;