const FormSkeleton = () => {
    return (
        <div className="grid grid-cols-1  p-3 space-y-3 animate-pulse">
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-full"></div>
            <div className="rounded-md h-10 bg-gray-300 w-[15%] mx-auto"></div>
        </div>
    )
}

export default FormSkeleton