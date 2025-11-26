export const DetailsSkeleton = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 animate-pulse">

            <div className="flex justify-center">
                <div className="w-96 h-64 bg-gray-300 rounded-lg"></div>
            </div>

 
            <div className="space-y-4">

                <div className="h-6 bg-gray-300 rounded w-2/3 mx-auto"></div>


                <div className="space-y-5">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>

                <div className="flex gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="w-5 h-5 bg-gray-300 rounded"></div>
                    ))}
                </div>

                <div className="flex justify-end">
                    <div className="h-10 w-24 bg-gray-300 rounded"></div>
                </div>
            </div>
        </div>
    );
};

