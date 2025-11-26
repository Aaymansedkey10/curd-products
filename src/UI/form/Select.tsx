import { type ChangeEvent, forwardRef, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

interface ISelectProps {
    title: string;
    name?: string;
    id: string;
    value?: string | number;
    changeSelectFunc?: (e: ChangeEvent<HTMLSelectElement>) => void;
    options: number[] | string[];
    requiredField?: boolean;
    
}

const Select = forwardRef<HTMLSelectElement, ISelectProps>(
    ({ title, name, id, value, changeSelectFunc, options, requiredField, ...rest }, ref) => {
        const location = useLocation();
        const path = location.pathname;
        const [showLabel, setShowLabel] = useState(true);
        useEffect(() => {
            if (path === "/categories" || path === "/products" || path === "/orders" || path === "/team") {
                setShowLabel(false);
            }
        }, [path])
        return (
            <div className="select ">
                {
                    showLabel &&
                    <label htmlFor={id} className="mb-1 inline-block font-bold capitalize">
                        {title} {requiredField && <span className="text-red-600 ml-1">*</span>}
                    </label>
                }
                <select
                    ref={ref}
                    title={title}
                    name={name}
                    id={id}
                    className={`mt-0.5  px-4 py-2 text-[12px] md:text-l font-bold rounded border-blue-secondary border shadow-sm sm:text-sm ${showLabel ? "w-full" : "w-20"}`}
                    onChange={changeSelectFunc}
                    value={value}
                    {...rest}
                >
                    {showLabel && <option value="">{`select ${name || title}`}</option> }
                    {options.map((n, i) => (
                        <option key={i} value={n} className="capitalize">{n}</option>
                    ))}
                </select>
            </div>
        )
    }
);

Select.displayName = "Select";

export default Select;
