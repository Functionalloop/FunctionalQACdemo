import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/Layout';
import { Home } from './pages/Home';

// Only the home page ships in the first download; the other pages load when visited.
const Book = lazy(() => import('./pages/Book').then((m) => ({ default: m.Book })));
const BookConfirmed = lazy(() => import('./pages/Book').then((m) => ({ default: m.BookConfirmed })));
const TrackLookup = lazy(() => import('./pages/Track').then((m) => ({ default: m.TrackLookup })));
const TrackJob = lazy(() => import('./pages/Track').then((m) => ({ default: m.TrackJob })));
const Credits = lazy(() => import('./pages/Credits').then((m) => ({ default: m.Credits })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));
const Workshop = lazy(() => import('./pages/Workshop').then((m) => ({ default: m.Workshop })));

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="book" element={<Book />} />
        <Route path="book/confirmed/:jobId" element={<BookConfirmed />} />
        <Route path="track" element={<TrackLookup />} />
        <Route path="track/:jobId" element={<TrackJob />} />
        <Route path="credits" element={<Credits />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      {/* Staff-side screen: no customer nav or footer */}
      <Route
        path="workshop"
        element={
          <Suspense fallback={<div className="min-h-svh bg-ink" />}>
            <Workshop />
          </Suspense>
        }
      />
    </Routes>
  );
}
