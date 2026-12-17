import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/Layout';
import { Book, BookConfirmed } from './pages/Book';
import { Credits } from './pages/Credits';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { TrackJob, TrackLookup } from './pages/Track';
import { Workshop } from './pages/Workshop';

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
      <Route path="workshop" element={<Workshop />} />
    </Routes>
  );
}
