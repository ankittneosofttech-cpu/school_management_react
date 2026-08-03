import "./Pagination.css";

function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}) {
    return (
        <div className="pagination">

            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(1)}
            >
                {"<<"}
            </button>

            <button
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                {"<"}
            </button>

            <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        className={
                            currentPage === index + 1
                                ? "active-page"
                                : ""
                        }
                        onClick={() => onPageChange(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                {">"}
            </button>

            <button
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(totalPages)}
            >
                {">>"}
            </button>

        </div>
    );
}

export default Pagination;