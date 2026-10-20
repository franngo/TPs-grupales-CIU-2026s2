import "./TextButton.css"

type Props = {
    children: React.ReactNode;
    onClick: () => void;
};

const TextButton = ({ children, onClick }: Props) => {
    return (
        <button className="text-button" type="button" onClick={onClick}>
            {children}
        </button>
    );
};

export default TextButton;