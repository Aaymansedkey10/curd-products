
interface ITableSkeletonProps{
    rows: number;
    cols: number;
}

const TableSkeleton = ({ rows , cols } : ITableSkeletonProps) => {
    return (
        <div className="overflow-x-auto animate-pulse">
            <table className="min-w-full border-collapse">
                <thead>
                    <tr>
                        {Array.from({ length: cols }).map((_, i) => (
                            <th key={i} className="px-4 py-2 border-b text-left">
                                <span className="sr-only">Loading header {i + 1}</span>
                                <div
                                    aria-hidden="true"
                                    className="h-4 w-20 bg-gray-300 rounded"
                                ></div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: rows }).map((_, rowIdx) => (
                        <tr key={rowIdx}>
                            {Array.from({ length: cols }).map((_, colIdx) => (
                                <td key={colIdx} className="px-4 py-3 border-b">
                                    <div
                                        aria-hidden="true"
                                        className="h-4 w-full bg-gray-200 rounded"
                                    ></div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TableSkeleton;
