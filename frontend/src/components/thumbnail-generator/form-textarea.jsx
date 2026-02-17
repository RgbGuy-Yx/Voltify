export default function FormTextarea({
    label,
    value,
    onChange,
    placeholder,
    rows = 3,
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-200">
                {label}
            </label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={rows}
                className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-600/50 transition resize-none"
            />
        </div>
    );
}
