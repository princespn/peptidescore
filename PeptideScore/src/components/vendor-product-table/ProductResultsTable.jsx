import React from "react";
import { handleFormatDate } from "@/lib/formatDate";
import PdfPreview from '@/components/pdf-render/PdfPreview'

const ProductResultsTable = ({ result }) => {
    if (!result?.results || !Array.isArray(result.results)) return null;

    // Score color coding function
    const getScoreColor = (score) => {
        if (score >= 0.7) return "bg-green-500 text-white";
        if (score >= 0.6 && score <= 0.69) return "bg-[#73C82C] text-white";
        if (score >= 0.5 && score <= 0.59) return "bg-yellow-500 text-white";
        if (score >= 0.3 && score <= 0.49) return "bg-red-500 text-white";
        return "bg-red-600 text-white";
    };

    const getTestColor = (test, score) => {
        if (test?.ranges?.length) {
            const range = test.ranges.find(r => score >= r.min && score <= r.max);
            if (range) return range.color;
        }
        if (test?.color) return test.color;

        // Fallback gray
        return "bg-gray-300 text-black";
    };



    const rows = result.results;

    const testCount = rows.length;

    // Parse Results
    const numericResults = rows
        .map((r) => parseFloat(r.result))
        .filter((n) => !isNaN(n));

    const min = Math.min(...numericResults);
    const max = Math.max(...numericResults);
    const avg =
        numericResults.reduce((a, b) => a + b, 0) / numericResults.length || 0;

    // Dates
    const dates = rows.map((r) => (r.date ? new Date(r.date) : null)).filter(Boolean);
    const lastDate = dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : null;
    const firstDate = dates.length ? new Date(Math.min(...dates.map((d) => d.getTime()))) : null;

    const headers = [
        { name: "Date" },
        { name: "Test" },
        { name: "Results" },
        { name: "Units" },
        { name: "Specification" },
        { name: "Status" },
        { name: "Report" },
    ];

    return (
        <div className="w-full pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-8 gap-8 mb-8">
                {/* Tests Count */}
                <div className="border-t border-black pt-6 sm:col-span-2">
                    <div className="flex items-center gap-4">
                        <h3 className="text-sm font-semibold text-black">Tests Count</h3>
                        <div className="px-4 bg-[#999999] rounded-full">
                            <span className="text-sm font-semibold text-white">{testCount}</span>
                        </div>
                    </div>
                </div>

                {/* Scores */}
                <div className="border-t border-black pt-6 sm:col-span-3">
                    <div className="flex flex-wrap items-center gap-4">
                        <h3 className="text-sm font-semibold text-black">Scores</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-[#666666]">AVG</span>
                            <span className={`test-score ${getScoreColor(avg)} rounded-[80px]`}>
                                {avg.toFixed(2)}
                            </span>
                            <span className="text-sm font-medium text-[#666666]">MIN</span>
                            <span className={`test-score ${getScoreColor(min)} rounded-[80px]`}>
                                {min.toFixed(2)}
                            </span>
                            <span className="text-sm font-medium text-[#666666]">MAX</span>
                            <span className={`test-score ${getScoreColor(max)} rounded-[80px]`}>
                                {max.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Last & First */}
                <div className="border-t border-black pt-6 sm:col-span-3">
                    <div className="flex items-center gap-4">
                        <h3 className="text-sm font-semibold text-black">Last</h3>
                        <div className="px-4 bg-[#999999] rounded-3xl">
                            <span className="text-[13px] font-semibold text-white">
                                {lastDate ? handleFormatDate(lastDate) : "-"}
                            </span>
                        </div>
                        <h3 className="text-sm font-semibold text-black">First</h3>
                        <div className="px-4 bg-[#999999] rounded-3xl">
                            <span className="text-[13px] font-semibold text-white">
                                {firstDate ? handleFormatDate(firstDate) : "-"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm/6 text-zinc-950 whitespace-nowrap">
                        {/* Header */}
                        <thead className="text-zinc-500">
                            <tr>
                                {headers.map((header, colIndex) => (
                                    <th
                                        key={colIndex}
                                        className="border-b border-zinc-950/10 px-4 py-3 align-middle"
                                    >
                                        {header.name}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Body */}
                        <tbody className="font-tabular">
                            {rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="hover:bg-zinc-50">
                                    {/* Date */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        {row.date ? handleFormatDate(row.date) : "-"}
                                    </td>

                                    {/* Test */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        {row.test.name}
                                    </td>

                                    {/* Results */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        <span
                                            className={`inline-flex items-center justify-center px-3 rounded-full ${getTestColor(
                                                row.test,
                                                parseFloat(row.result)
                                            )}`}
                                        >
                                            {parseFloat(row.result ?? 0.0).toFixed(2)}
                                        </span>

                                    </td>

                                    {/* Units */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        <span className="inline-flex items-center justify-center px-3 rounded-full bg-gray-100">
                                            {row?.units?.name}
                                        </span>
                                    </td>

                                    {/* Specification */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        <span className="inline-flex items-center justify-center px-3 rounded-full bg-gray-100">
                                            {row.specification.name}
                                        </span>
                                    </td>

                                    {/* Status */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle italic text-gray-800">
                                        {row.status.name}
                                    </td>

                                    {/* Report */}
                                    <td className="px-4 border-b border-zinc-950/5 py-4 align-middle">
                                        <PdfPreview report={row.report} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductResultsTable;
