// Configuration for Vendors Table (Table 1)
export const vendorsTableConfig = {
  title: "Tests",
  columns: [
    { key: "logo", header: "", type: "", sortable: true },
    { key: "name", header: "Vendor name", type: "vendor", sortable: true },
    {
      key: "ratingRange",
      header: "Ratings range",
      type: "ratingRange",
      sortable: false,
      tooltip:
        "These Peptide Score Ratings are calculated from the test scores of samples sourced from each vendor, and factor:\n- The average of all test scores\n- The worst-rated test\n- The total number of tests\n- The ratings are updated when new tests are added to the PeptideScore database.",
    },
    { key: "products", header: "Products", type: "number", sortable: false },
    { key: "count", header: "Count", type: "number", sortable: false },
    { key: "avg", header: "Avg", type: "score", sortable: false },
    { key: "min", header: "Min", type: "score", sortable: false },
    { key: "max", header: "Max", type: "score", sortable: false },
    { key: "oldest", header: "Oldest", type: "date", sortable: false },
    { key: "mostRecent", header: "Most Recent", type: "date", sortable: false },
  ],
};

// Configuration for Vendor Table (Table 2)
export const vendorTable = {
  title: "Tests",
  columns: [
    { key: "name", header: "Product", type: "vendor", sortable: true },
    {
      key: "ratingRange",
      header: "Ratings",
      type: "ratingRange",
      sortable: false,
      tooltip:
        "These Peptide Score Ratings are calculated from the test scores of samples sourced from each vendor, and factor:\n- The average of all test scores\n- The worst-rated test\n- The total number of tests\n- The ratings are updated when new tests are added to the PeptideScore database.",
    },
    { key: "count", header: "Count", type: "number", sortable: false },
    { key: "avg", header: "Avg", type: "score", sortable: false },
    { key: "min", header: "Min", type: "score", sortable: false },
    { key: "max", header: "Max", type: "score", sortable: false },
    { key: "oldest", header: "Oldest", type: "date", sortable: false },
    { key: "mostRecent", header: "Most Recent", type: "date", sortable: false },
  ],
};

// Configuration for Products Table (Table 2)
export const productsTableConfig = {
  title: "Tests",
  columns: [
    { key: "name", header: "Product name", type: "product", sortable: false },
    { key: "vendors", header: "Vendors", type: "number", sortable: true },
    { key: "count", header: "Count", type: "number", sortable: false },
    { key: "avg", header: "Avg", type: "score", sortable: false },
    { key: "min", header: "Min", type: "score", sortable: false },
    { key: "max", header: "Max", type: "score", sortable: false },
    { key: "latest", header: "Latest", type: "date", sortable: false },
  ],
};

// Configuration for Product Details Table (Table 3)
export const productDetailsTableConfig = {
  title: "Tests",
  columns: [
    { key: "logo", header: "", type: "", sortable: true },
    { key: "name", header: "Vendors", type: "vendor", sortable: false },
    { key: "rating", header: "Rating", type: "ratingBadge", sortable: false },
    { key: "count", header: "Count", type: "number", sortable: false },
    { key: "avg", header: "Avg", type: "score", sortable: false },
    { key: "min", header: "Min", type: "score", sortable: false },
    { key: "max", header: "Max", type: "score", sortable: false },
    { key: "oldest", header: "Oldest", type: "date", sortable: false },
    { key: "mostRecent", header: "Most Recent", type: "date", sortable: false },
    // { key: "testScore", header: "Test Score", type: "score", sortable: false },
  ],
};

export const productDetailsTableConfig2 = {
  title: "Tests",
  columns: [
    { key: "name", header: "Product", type: "product", sortable: false },
    { key: "rating", header: "Rating", type: "ratingBadge", sortable: false },
    { key: "count", header: "Count", type: "number", sortable: false },
    { key: "avg", header: "Avg", type: "score", sortable: false },
    { key: "min", header: "Min", type: "score", sortable: false },
    { key: "max", header: "Max", type: "score", sortable: false },
    { key: "oldest", header: "Oldest", type: "date", sortable: false },
    { key: "mostRecent", header: "Most Recent", type: "date", sortable: false },
  ],
};

// Configuration for Recent Tests Details Table (Table 3)
export const recentTestsDetailsTableConfig = {
  title: "Quantity",
  columns: [
    { key: "testDate", header: "Test Date", type: "date", sortable: false },
    {
      key: "certificate",
      header: "Certificate",
      type: "viewButton",
      sortable: false,
    },
    { key: "testScore", header: "Test Score", type: "score", sortable: false },
    // { key: "batch", header: "Batch", type: "batch", sortable: false },
    { key: "label", header: "Label", type: "label", sortable: false },
    { key: "tested", header: "Tested", type: "testedLabel", sortable: false },
    {
      key: "difference",
      header: "Difference",
      type: "difference",
      sortable: false,
    },
    { key: "purity", header: "Purity", type: "difference", sortable: false },
    { key: "batchId", header: "Batch ID", type: "batchId", sortable: false },
    {
      key: "container",
      header: "Container",
      type: "testedLabel",
      sortable: false,
    },
    {
      key: "testedAt",
      header: "Tested At",
      type: "testedLabel",
      sortable: false,
    },
    { key: "sentBy", header: "Sent By", type: "sentBy", sortable: false },
  ],
};

export const recentTestsDetailsTableConfig2 = {
  title: "Quantity",
  columns: [
    { key: "testDate", header: "Test Date", type: "date", sortable: false },
    {
      key: "certificate",
      header: "Certificate",
      type: "viewButton",
      sortable: false,
    },
    { key: "testScore", header: "Test Score", type: "score", sortable: false },
    { key: "label", header: "Label", type: "label", sortable: false },
    // { key: "batch", header: "Batch", type: "batch", sortable: false },
    { key: "tested", header: "Tested", type: "testedLabel", sortable: false },
    {
      key: "difference",
      header: "Difference",
      type: "difference",
      sortable: false,
    },
    { key: "purity", header: "Purity", type: "difference", sortable: false },
    { key: "batchId", header: "Batch ID", type: "batchId", sortable: false },
    {
      key: "container",
      header: "Container",
      type: "testedLabel",
      sortable: false,
    },
    {
      key: "testedAt",
      header: "Tested At",
      type: "testedLabel",
      sortable: false,
    },
    { key: "sentBy", header: "Sent By", type: "sentBy", sortable: false },
  ],
};

// export const recentProductTests = [
//   {
//     testDate: "16 Jul 2025",
//     receivedDate: "18 Apr 2025",
//     name: "Peptide-S",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 3.5,
//     label: "10mg",
//     tested: "11.180mg",
//     difference: "+22.38%",
//     purity: "99.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Public",
//   },
//   {
//     testDate: "16 Jul 2025",
//     name: "Peptide-S",
//     receivedDate: "18 Apr 2025",
//     totalSamples: 25,
//     purityScore: 4.8,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 3.5,
//     label: "10mg",
//     tested: "11.180mg",
//     difference: "+48.3%",
//     purity: "84.32%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Public",
//   },
//   {
//     testDate: "16 Jul 2025",
//     name: "Peptide-S",
//     receivedDate: "18 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 3.5,
//     label: "10mg",
//     tested: "11.180mg",
//     difference: "-38.32%",
//     purity: "95.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Public",
//   },
//   {
//     testDate: "16 Jul 2025",
//     name: "Peptide-S",
//     receivedDate: "18 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 3.5,
//     label: "10mg",
//     tested: "11.180mg",
//     difference: "+84.00%",
//     purity: "91.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Finnrick",
//   },
//   {
//     testDate: "16 Jul 2025",
//     name: "Paramount Peptides",
//     receivedDate: "18 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 7.5,
//     label: "10mg",
//     tested: "12.180mg",
//     difference: "-24.23%",
//     purity: "94.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Public",
//   },
//   {
//     testDate: "8 Jul 2025",
//     name: "Paramount Peptides",
//     receivedDate: "4 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 2.2,
//     label: "20mg",
//     tested: "11.180mg",
//     difference: "+93.27%",
//     purity: "99.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Public",
//   },
//   {
//     testDate: "8 Jul 2025",
//     name: "Amino Amigos",
//     receivedDate: "8 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 3.5,
//     label: "15mg",
//     tested: "14.180mg",
//     difference: "-37.21%",
//     purity: "99.38%",
//     batchId: "2 Jun 2025",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab E",
//     sentBy: "Finnrick",
//   },
//   {
//     testDate: "30 Jun 2025",
//     name: "Zhejiang Yichenkang Biotechnology",
//     receivedDate: "37 Apr 2025",
//     totalSamples: 13,
//     purityScore: 1.4,
//     quantity: 2.6,
//     certificate: "View",
//     testSore: 5.2,
//     label: "5mg",
//     tested: "20.00mg",
//     difference: "+46.58%",
//     purity: "99.38%",
//     batchId: "",
//     container: "No Label / Silver Crimp / Yellow Cap",
//     testedAt: "Lab A",
//     sentBy: "Public",
//   },
// ];

// Static data removed - now using backend API

// Static data removed - now using backend API

// Static data removed - now using backend API

// Static data removed - now using backend API

// Static data removed - now using backend API

// Static data removed - now using backend API
