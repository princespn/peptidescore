# DataTable Component System

## Overview
A flexible, reusable table component that can handle multiple table designs through configuration. Perfect for creating consistent table UIs across your application.

## Components Created
- `DataTable.jsx` - Main reusable table component
- `tableConfigs.js` - Configuration and data for all table types
- Example implementations for all three table types

## How to Use

### 1. Basic Usage

```jsx
import DataTable from "@/components/ui/DataTable";
import { vendorsTableConfig, vendorsData } from "@/config/tableConfigs";

export default function MyPage() {
  return (
    <DataTable 
      title={vendorsTableConfig.title}
      columns={vendorsTableConfig.columns}
      data={vendorsData}
      tableType="vendors"
    />
  );
}
```

### 2. Supported Table Types

#### **Vendors Table (Table 1)**
- Features: Vendor logos, rating range gradients, score badges
- Usage: `tableType="vendors"`
- Config: `vendorsTableConfig`

#### **Products Table (Table 2)**  
- Features: Product names, vendor counts, score badges
- Usage: `tableType="products"`
- Config: `productsTableConfig`

#### **Product Details Table (Table 3)**
- Features: Product names, rating badges (A GREAT, B GOOD), score badges
- Usage: `tableType="productDetails"`
- Config: `productDetailsTableConfig`

### 3. Column Types Supported

| Type | Description | Example |
|------|-------------|---------|
| `vendor` | Vendor name with logo | Polaris Peptides |
| `product` | Blue clickable product name | Tirzepatide |
| `ratingRange` | Gradient A-D, A-E badges | A to D |
| `ratingBadge` | Rating badges with labels | A GREAT |
| `score` | Color-coded score badges | 7.5 |
| `number` | Plain number display | 57 |
| `date` | Date string | 17 Dec 2024 |

### 4. Adding New Table Types

#### Step 1: Create Configuration
```js
// In tableConfigs.js
export const myTableConfig = {
  title: "My Tests",
  columns: [
    { key: "name", header: "Name", type: "product", sortable: false },
    { key: "score", header: "Score", type: "score", sortable: false },
    // ... more columns
  ]
};

export const myTableData = [
  { name: "Item 1", score: 8.5 },
  // ... more data
];
```

#### Step 2: Use in Component
```jsx
import DataTable from "@/components/ui/DataTable";
import { myTableConfig, myTableData } from "@/config/tableConfigs";

export default function MyTable() {
  return (
    <DataTable 
      title={myTableConfig.title}
      columns={myTableConfig.columns}
      data={myTableData}
      tableType="custom"
    />
  );
}
```

### 5. Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | "Tests" | Table title displayed in header |
| `columns` | array | [] | Column configuration array |
| `data` | array | [] | Table data array |
| `tableType` | string | "vendors" | Table type identifier |

### 6. Benefits

✅ **Single Source of Truth**: One component for all table designs  
✅ **Consistent Styling**: Same look and feel across all tables  
✅ **Easy Maintenance**: Change logic in one place  
✅ **Type Safety**: Standardized column types  
✅ **Flexible**: Easy to add new table types  
✅ **Responsive**: Works on all screen sizes  

### 7. File Structure
```
src/
├── components/ui/
│   ├── DataTable.jsx          # Main component
│   └── ProductDetailsTable.jsx # Example usage
├── config/
│   └── tableConfigs.js        # All configurations
└── app/
    ├── vendors/page.jsx       # Vendors table
    └── products/page.jsx      # Products table
```

## Examples in Action

All three table designs from your images are now implemented using this single reusable component system! 