import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col gap-section">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
