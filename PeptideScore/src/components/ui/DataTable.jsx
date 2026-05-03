"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { slugify } from "@/lib/slugify";
import { useParams } from "next/navigation";
import { Search } from "lucide-react";

const DataTable = ({
  search = "",
  setSearch = null,
  title = "Tests",
  columns = [],
  data = [],
  tableType = "vendors", // vendors, products, productDetails
  vendorContext = null, // vendor name for contextual navigation
}) => {
  const pathname = usePathname();

  // Score color coding function
  const getScoreColor = (score, count) => {
    if (count == 0) return "bg-gray-500 text-white";
    if (score >= 7) return "bg-green-500 text-white";
    if (score >= 6 && score <= 6.9) return "bg-[#73C82C] text-white";
    if (score >= 5 && score <= 5.9) return "bg-yellow-500 text-white";
    if (score >= 3 && score <= 4.9) return "bg-red-500 text-white";
    return "bg-red-600 text-white";
  };

  // Rating range gradient function
  const getRatingRangeGradient = (from, to) => {
    const solidClasses = {
      A: "bg-[#0e8a4a]",
      B: "bg-[#73c82c]",
      C: "bg-[#ffb800]",
      D: "bg-[#f47216]",
      E: "bg-[#ef3120]",
      X: "bg-[#9A9A9A]"
    };

    const ratingStops = {
      A: "#0e8a4a",
      B: "#73c82c",
      C: "#ffb800",
      D: "#f47216",
      E: "#ef3120",
      X: "#9A9A9A"
    };

    const ratingOrder = ["A", "B", "C", "D", "E"];

    if (from === to) {
      return solidClasses[from];
    }

    const fromIndex = ratingOrder.indexOf(from);
    const toIndex = ratingOrder.indexOf(to);

    const [start, end] =
      fromIndex < toIndex ? [fromIndex, toIndex] : [toIndex, fromIndex];

    const range = ratingOrder.slice(start, end + 1);

    const step = 100 / (range.length - 1); 

    const gradientStops = range
      .map((rating, i) => `${ratingStops[rating]} ${i * step}%`)
      .join(", ");

    return {
      background: `linear-gradient(to right, ${gradientStops})`
    };
  };


  // Rating badge function
  const getRatingBadge = (rating, label) => {
    const colors = {
      A: "bg-green-500",
      B: "bg-green-400",
      C: "bg-yellow-500",
      D: "bg-orange-500",
      E: "bg-red-500",
    };

    return (
      <div
        className={`inline-flex items-center px-4 py-2 rounded-full ${colors[rating] || colors["A"]
          } text-white`}
      >
        <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm font-bold text-gray-800 mr-2">
          {rating}
        </span>
        <span className="text-sm font-medium">{label}</span>
      </div>
    );
  };

  // Cell renderer function
  const renderCell = (column, value, rowData) => {
    switch (column.type) {
      case "vendor":
        return pathname.includes("vendor") || pathname.includes("products") ? (
          <div className="flex items-center space-x-3">
            <Link href={`/vendors/${slugify(value)}-reviews`}>
              <div className="font-semibold text-[20px] font-inter text-blue-600 hover:text-blue-800 cursor-pointer">
                {value}
              </div>
            </Link>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="font-semibold text-[20px] font-inter text-blue-600 hover:text-blue-800 cursor-pointer">
              {value}
            </div>
          </div>
        );

      case "product":
        const productHref = vendorContext
          ? `/vendors/${slugify(vendorContext)}-reviews/${slugify(value)}`
          : `/products/${encodeURIComponent(value)}`;
        return (
          <Link href={productHref}>
            <div className="font-semibold text-[20px] font-inter text-blue-600 hover:text-blue-800 cursor-pointer">
              {value}
            </div>
          </Link>
        );

      case "text":
        return (
          <Link href={`/products/${encodeURIComponent(value)}`}>
            <div className="font-semibold text-sm font-inter text-gray-900 hover:text-gray-700 cursor-pointer">
              {value}
            </div>
          </Link>
        );

      case "plainText":
        return (
          <div className="font-semibold text-sm font-inter text-gray-900">
            {value}
          </div>
        );

      case "label":
        return (
          <p className="text-zinc-500 text-right relative px-4 border-b border-zinc-950/5 py-4 sm:first:pl-1 sm:last:pr-1">
            {value}
          </p>
        );

      case "batch":
        return (
          <div className="inline-flex items-center">
            <span>{value}</span>
            <span className="inline-block">
              <div className="group relative inline-block ml-2">
                <button
                  type="button"
                  aria-label="Information"
                  className="ml-2 px-2 py-1 text-xs text-zinc-400 hover:text-zinc-800 border border-zinc-400 hover:border-zinc-800 rounded-full focus:outline-none cursor-pointer"
                >
                  website
                </button>
                <div className="absolute z-10 hidden group-hover:block w-80 p-4 mt-1 text-[10px] text-left text-white bg-gray-800 border border-gray-600 rounded-lg shadow-lg font-inter">
                  <p className="mb-3 font-medium text-[14px]">
                    These Peptide Score Ratings are calculated from the test scores
                    of samples sourced from {vendorName}, and factor:
                  </p>
                  <ul className="mb-3 space-y-1 list-disc list-inside text-[14px]">
                    <li>The average of all test scores</li>
                    <li>The worst-rated test</li>
                    <li>The total number of tests</li>
                  </ul>
                  <p className="text-[14px]">
                    The ratings are updated when new tests are added to the
                    PeptideScore database.
                  </p>
                </div>
              </div>
            </span>
          </div>
        );

      case "testedLabel":
        return (
          <p className="text-right relative px-4 border-b border-zinc-950/5 py-4 sm:first:pl-1 sm:last:pr-1">
            {value}
          </p>
        );

      case "viewButton":
        const params = useParams();

        const formatDate = (dateStr) => {
          if (!dateStr) return "";
          // Handle different date formats
          let d;
          if (dateStr.includes("/")) {
            // Handle "16 Jul 2025" format or similar
            d = new Date(dateStr);
          } else {
            d = new Date(dateStr);
          }
          const year = d.getFullYear();
          const month = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          return `${year}${month}${day}`;
        };

        // Handle different page types:
        // On vendor pages: use productName from rowData, vendor name comes from URL
        // On product pages: rowData.name contains vendor name, product name comes from URL
        let productNameSlug, vendorNameSlug;

        if (params?.vendorName) {
          // We're on a vendor page
          productNameSlug = slugify(rowData.productName || rowData.name || ""); // Use productName field
          vendorNameSlug = slugify(decodeURIComponent(params.vendorName));
        } else if (params?.productName) {
          // We're on a product page
          productNameSlug = slugify(decodeURIComponent(params.productName));
          vendorNameSlug = slugify(rowData.name || ""); // rowData.name is vendor name
        } else {
          // Fallback
          productNameSlug = slugify(rowData.name || "");
          vendorNameSlug = "unknown";
        }

        const testDateSlug = formatDate(rowData.testDate);

        // Create unique identifier for the test
        const identifier = rowData.identifier || "test";
        const url = `/testing-certificate/${productNameSlug}/${vendorNameSlug}/${testDateSlug}-${identifier
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "-")}`;

        return (
          <span className="flex justify-center">
            <Link
              className="inline-flex h-6 items-center justify-center gap-1.5 px-2 py-0 rounded-full border bg-[#2663ec] border-[#2663ec] text-white hover:bg-blue-700 transition-colors"
              href={url}
            >
              <span className="text-xs font-medium">View</span>
            </Link>
          </span>
        );

      case "difference":
        const displayValue = value || ""; // Provide empty string as default
        return (
          <p className="text-right relative px-4 border-b border-zinc-950/5 py-4 sm:first:pl-1 sm:last:pr-1">
            <span
              className={`rounded-full px-[8px] py-[6px] font-semibold text-xs score-fair ${displayValue.startsWith("-")
                ? "bg-white border-[#e57c72] border-2"
                : "bg-[#aadec5]"
                }`}
            >
              {displayValue}
            </span>
          </p>
        );

      case "ratingRange":
        return (
          <div className="relative inline-flex items-center gap-[1px]">
            <div className="flex flex-col items-center justify-center w-full">
              {value.from === value.to ? <>
                <div className="relative flex items-center justify-center w-[102px] h-10">
                  <div
                    className={`absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center ${getRatingRangeGradient(
                      value.from,
                      value.to
                    )}`}
                  />

                  <div className="absolute right-8 top-0.5 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[35px] w-[35px]">
                    <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                      {value.to}
                    </span>
                  </div>
                </div>
              </> :

                <div className="relative flex items-center justify-center w-[102px] h-10">
                  <div
                    style={getRatingRangeGradient(value.from, value.to)}
                    className={`absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center`}
                  >
                    {value.from && value.to ? (
                      <span className="absolute inset-0 text-white flex items-center justify-center text-xs font-bold">
                        to
                      </span>
                    ) : (
                      <span className="absolute inset-0 left-7 text-white flex items-center justify-center text-xs font-bold">
                        {value.rating === "A"
                          ? "GREAT"
                          : value.rating === "B"
                            ? "GOOD"
                            : value.rating === "C"
                              ? "OKAY"
                              : value.rating === "D"
                                ? "POOR"
                                : "BAD"}
                      </span>
                    )}
                  </div>
                  {value.from ? (
                    <div className="absolute left-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                      <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                        {value.from}
                      </span>
                    </div>
                  ) : (
                    <div className="absolute left-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                      <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                        {value.rating}
                      </span>
                    </div>
                  )}
                  {value.to ? (
                    <div className="absolute right-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                      <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                        {value.to}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                </div>}
            </div>
          </div>
        );

      case "ratingBadge":
        return (
          <div className="relative inline-flex items-center gap-[1px]">
            <div className="flex flex-col items-center justify-center w-full">
              <div className="relative flex items-center justify-center w-[102px] h-10">
                <div
                  className={`absolute z-0 left-0 right-0 mx-auto h-full w-full rounded-full flex items-center justify-center ${value.rating === "A"
                    ? "bg-[#0E8A4A]"
                    : value.rating === "B"
                      ? "bg-[#73C82C]"
                      : value.rating === "C"
                        ? "bg-[#FFB800]"
                        : value.rating === "D"
                          ? "bg-[#F47216]"
                          : "bg-[#EF3120]"
                    }`}
                >
                  {value.from && value.to ? (
                    <span className="absolute inset-0 text-white flex items-center justify-center text-xs font-bold">
                      to
                    </span>
                  ) : (
                    <span className="absolute inset-0 left-7 text-white flex items-center justify-center text-xs font-bold">
                      {value.rating === "A"
                        ? "GREAT"
                        : value.rating === "B"
                          ? "GOOD"
                          : value.rating === "C"
                            ? "OKAY"
                            : value.rating === "D"
                              ? "POOR"
                              : "BAD"}
                    </span>
                  )}
                </div>
                {value.from ? (
                  <div className="absolute left-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                    <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                      {value.from}
                    </span>
                  </div>
                ) : (
                  <div className="absolute left-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                    <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                      {value.rating}
                    </span>
                  </div>
                )}
                {value.to ? (
                  <div className="absolute right-0 top-0 bottom-0 font-inter text-white flex justify-center items-center text-center border border-white rounded-[200px] h-[40px] w-[40px]">
                    <span className="rating-circle  outline-circle relative z-[1] text-center font-semibold">
                      {value.to}
                    </span>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        );

      case "score":
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-bold test-score ${getScoreColor(
              value, rowData.count
            )}`}
          >
            {(value * 1).toFixed(1)}
          </span>
        );

      case "number":
        return <span className={`text-sm text-gray-900 mr-1 ${value === 0 && "!text-gray-400"} `}>{value}</span>;

      case "date":
        return <span className="text-sm text-gray-900">{value}</span>;

      case "sentBy":
        return (
          <span className="text-zinc-500 inline-flex items-center gap-x-1.5 px-1.5 py-1 text-sm/5 font-medium sm:text-xs/5 rounded-full bg-white border border-[#a9a9a9]">
            {value}
          </span>
        );

      case "batchId":
        return (
          <span
            className={`${value
              ? "rounded-full px-[8px] py-[2px] font-semibold text-xs score-good"
              : "text-zinc-500 inline-flex items-center gap-x-1.5 px-1.5 text-sm/5 font-medium sm:text-xs/5 rounded-full bg-white border-2 border-[#e57c72] py-1"
              }`}
          >
            {value || "(no batch ID)"}
          </span>
        );

      default:
        return <span className="text-2xl text-gray-900">{value}</span>;
    }
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Table Container */}
        <div className="overflow-hidden">
          <div className="overflow-x-auto">
            {setSearch && (
              <div className="flex items-center gap-5">
                <p>Search: </p>
                <div className={`flex cursor-pointer text-sm items-center justify-between border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}>
                  <input
                    value={search ? search : ""}
                    type="text"
                    placeholder="Search"
                    className="outline-none w-full"
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <Search color="#d1d5dc" />
                </div>
              </div>
            )
            }
            {
              data.length > 0 ?
                <table className="w-full">
                  {/* Table Header */}
                  <thead>
                    <tr>
                      <th colSpan="4"></th>
                      <th
                        className="text-center px-2 py-3 border-b border-[#444444] text-[#444444]"
                        colSpan="6"
                      >
                        {title}
                      </th>
                      <td></td>
                    </tr>

                    <tr>
                      {columns.map((column, index) => (
                        <th
                          key={index}
                          className="px-3 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider"
                        >
                          <div className="flex items-center space-x-1">
                            <span className="text-[11px] font-extrabold font-inter">
                              {column.header}
                            </span>
                            {column.tooltip && (
                              <div className="group relative inline-block">
                                <button
                                  type="button"
                                  aria-label="Information"
                                  className="text-gray-400 hover:text-gray-500 focus:outline-none cursor-pointer"
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="h-5 w-5 ml-1"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                                    ></path>
                                  </svg>
                                </button>
                                <div className="absolute z-10 hidden group-hover:block w-80 p-4 mt-1 text-[10px] text-left text-white bg-gray-800 border border-gray-600 rounded-lg shadow-lg font-inter">
                                  <p className="mb-3 font-medium">
                                    These Peptide Score Ratings are calculated from the
                                    test scores of samples sourced from each vendor,
                                    and factor:
                                  </p>
                                  <ul className="mb-3 space-y-1 list-disc list-inside">
                                    <li>The average of all test scores</li>
                                    <li>The worst-rated test</li>
                                    <li>The total number of tests</li>
                                  </ul>
                                  <p className="text-[10px]">
                                    The ratings are updated when new tests are added
                                    to the PeptideScore database.
                                  </p>
                                </div>
                              </div>
                            )}

                            {pathname.includes("/vendors") && column.sortable && (
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                {column.key === "vendor" ||
                                  column.key === "vendors" ? (
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M7 7l10-10M7 7l10 10M7 7h10"
                                  />
                                ) : column.key === "rating" ? (
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                ) : null}
                              </svg>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody>
                    {data.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {columns.map((column, colIndex) => (
                          <td
                            key={colIndex}
                            className={`px-3 py-5 whitespace-nowrap  w-auto max-w-[220px] overflow-hidden        
         ${pathname === "/vendors" ? "text-end" : ""}`}
                          >
                            {renderCell(column, row[column.key], row)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                : <p className="flex items-center justify-center w-full italic bold text-sm text-center py-8 text-gray-500">
                  No products available</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
