import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import type { FormField } from '../types/types';
import { colors } from '../constants/colors';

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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: colors.surfaceContainer,
        borderRadius: 8,
        padding: 24,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 20,
        color: colors.onSurface,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        color: colors.onSurface,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 4,
        padding: 12,
        fontSize: 14,
        color: colors.onSurface,
    },
    inputError: {
        borderColor: colors.error,
    },
    errorText: {
        color: colors.error,
        fontSize: 12,
        marginTop: 4,
    },
    globalError: {
        color: colors.error,
        marginBottom: 12,
        textAlign: 'center',
    },
    button: {
        backgroundColor: colors.info,
        borderRadius: 4,
        padding: 14,
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    },
    buttonText: {
        color: colors.surfaceContainer,
        fontSize: 16,
        fontWeight: '500',
    },
    bottomLink: {
        color: colors.info,
        textAlign: 'center',
        fontSize: 14,
    },
    scrollContainer: {
    flexGrow: 1,
    paddingVertical: 20,
    backgroundColor: colors.surface,
    },
});