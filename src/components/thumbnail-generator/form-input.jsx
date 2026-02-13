export default function FormInput({
    label,
    value,
    onChange,
    placeholder,
    maxLength = 100,
    showCounter = true,
    type = "text",
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                {label}
            </label>
            <div className="relative">
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-600/50 transition"
                />
                {showCounter && maxLength && (
                    <span className="absolute right-3 top-2.5 text-xs text-gray-500">
                        {value.length}/{maxLength}
                    </span>
                )}
            </div>
        </div>
    );
}
