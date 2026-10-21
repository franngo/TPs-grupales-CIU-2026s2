import type {FormField} from "../../types/types.ts";
import { BlueButton } from "../"
import "./AuthForm.css";

interface AuthFormProps {
    title: string;
    fields: FormField[];
    onSubmit: (e: { preventDefault: () => void }) => void;
    submitText: string;
    globalError?: string;
    bottomLink?: {
        text: string;
        onClick: () => void;
    };
}

const AuthForm = ({ title, fields, onSubmit, submitText, globalError, bottomLink }: AuthFormProps) => {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1 className="auth-title">{title}</h1>
                <form onSubmit={onSubmit} className="auth-form">
                    {fields.map((field) => (
                        <div key={field.id} className="auth-input-group">
                            <label htmlFor={field.id}>{field.label}</label>
                            <input
                                id={field.id}
                                type={field.type}
                                placeholder={field.placeholder}
                                value={field.value}
                                onChange={field.onChange}
                                required={field.required}
                                className={field.error ? "input-error" : ""}
                            />
                            {field.error && <span className="auth-error-text">{field.error}</span>}
                        </div>
                    ))}

                    {globalError && <p className="auth-global-error">{globalError}</p>}

                    <div className="auth-button-container">
                        <BlueButton
                            variant="auth"
                            size="small"
                            type="submit"
                        >
                            {submitText}
                        </BlueButton>
                    </div>
                </form>

                {bottomLink && (
                    <div className="auth-bottom-link">
                        <span onClick={bottomLink.onClick}>{bottomLink.text}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthForm;