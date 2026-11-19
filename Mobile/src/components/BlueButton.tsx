import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { styles } from '@/styles/components-styles/blueButton.style';

interface BlueButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
    loading?: boolean;
}

export default function BlueButton({ title, onPress, variant = 'primary', disabled, loading }: BlueButtonProps) {
    return (
        <TouchableOpacity
            style={[
                styles.button,
                variant === 'secondary' && styles.buttonSecondary,
                disabled && styles.buttonDisabled
            ]}
            onPress={onPress}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text style={[styles.text, variant === 'secondary' && styles.textSecondary]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}