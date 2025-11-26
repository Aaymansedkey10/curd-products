import { ChevronLeft, ChevronRight } from "lucide-react"
import type React from "react";

interface IPaginationButtonsProps {
    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
    totalPages: number;
}

const PaginationButtons = ({ currentPage, setCurrentPage, totalPages }: IPaginationButtonsProps) => {
    if (totalPages <= 1) return null;
    return (
        <div className="flex justify-center items-center gap-2 mt-4 px-3">
            {/* Previous Button */}
            <button
                title="previous page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="px-3 py-1 bg-blue-secondary text-white font-bold rounded disabled:opacity-50"
            >
                <ChevronLeft size={15} />
            </button>

            {/* Dynamic Page Numbers */}
            <div className="flex items-center gap-3 mx-10 text-[18px]">
                <span className="inline-block text-blue-secondary font-bold">{currentPage}</span>
                <span className="inline-block text-blue-secondary font-bold">/</span>
                <span className="inline-block text-muted-color font-bold">{totalPages}</span>
            </div>
            {/* Next Button */}
            <button
                title="next page"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="px-3 py-1 bg-blue-secondary text-white font-bold rounded disabled:opacity-50"
            >
                <ChevronRight size={15} />
            </button>
        </div>
    );
};

export default PaginationButtons;
