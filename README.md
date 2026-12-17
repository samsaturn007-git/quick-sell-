# Customer Directory

A React and TypeScript experiment in browsing a large list without rendering every row at once. The Material UI table supports incremental scrolling, sortable columns and search by name, email or phone.

![Customer directory with a search box, sortable scores and generated example contact details](docs/screenshots/customer-table.png)

*Local preview with generated rows and example contact details.*

## From a keystroke to the next page

| Stage | Implementation |
| --- | --- |
| Build the dataset | [useCustomerData](src/hooks/useCustomerData.ts) generates batches of 10,000 records and yields between batches. |
| Find a match | [CustomerList](src/components/CustomerList/CustomerList.tsx) waits 250 ms after typing before applying the query. |
| Change the ordering | [Header controls](src/components/CustomerList/CustomerTableHeader.tsx) select a column and direction. |
| Extend the table | [CustomerTable](src/components/CustomerList/CustomerTable.tsx) uses Intersection Observer to reveal another 30 rows at a time. |

## Performance trade-off

The requested dataset size is one million rows. Incremental rendering limits the initial DOM size, but the full array stays in memory and filtering still scans it. The generator reuses identifiers across batches. Treat the count as a workload size. Rows can repeat across batches.

## Run locally

```sh
npm ci
npm run dev
```

Try searching for a surname and sorting by score. For a smaller workload, reduce the argument to `useCustomerData` in `CustomerList.tsx` before starting the app.
