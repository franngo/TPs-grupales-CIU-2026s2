import './Pagination.css';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPrevPage: () => void;
    onNextPage: () => void;
}

const Pagination = ({ currentPage, totalPages, onPrevPage, onNextPage }: PaginationProps) => {
    if (totalPages <= 0) return null;

    return (
        <div className="pagination-container">
            <button
                onClick={onPrevPage}
                disabled={currentPage === 1}
                className="pagination-btn"
                title="Anterior"
            >
                <span>&lt;</span> Anterior
            </button>

            <span className="page-info">{currentPage} de {totalPages}</span>

            <button
                onClick={onNextPage}
                disabled={currentPage === totalPages}
                className="pagination-btn"
                title="Siguiente"
            >
                Siguiente <span>&gt;</span>
            </button>
        </div>
    );
};

export default Pagination;