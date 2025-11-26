const CardSkeleton = () => {
    return (
        <div className="grid grid-cols-1  p-3  animate-pulse">
            <div className="rounded-md h-[200px] bg-gray-300  w-full mb-3"></div>
            <div className='flex items-center justify-between mb-3'>
                <div className="rounded-md h-[30px] bg-gray-300 w-5/6"></div>
                <div className="rounded-md h-[30px] bg-gray-300  w-[10%]"></div>
            </div>
            <div className="rounded-md h-[50px] bg-gray-300  w-full"></div>
        </div>
    )
}

export default CardSkeleton