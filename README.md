# React Internship Assignment

## Tech Stack
- React
- TypeScript
- Vite
- PrimeReact

## Features
- Displays artwork data from the Art Institute of Chicago API
- Server-side pagination using PrimeReact DataTable
- Checkbox-based row selection
- Persistent row selection across pages
- Custom row selection overlay (current page only)

## Pagination
- Data is fetched page-by-page from the API
- No prefetching or caching of other pages
- API is called only when the user changes pages

## Selection Strategy
- Only row IDs are stored to track selection and deselection
- No row objects from other pages are stored
- On each page load, selection state is derived by matching current page rows with stored IDs
- Custom row selection is limited to the currently loaded page

## Notes
- No bulk API calls are used
- No mass data storage is implemented
- Application follows assignment constraints regarding performance and memory usage
