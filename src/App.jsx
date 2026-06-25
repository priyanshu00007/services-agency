import { useState } from 'react';
import { RouterProvider, ToastProvider } from './context';
import { CustomCursor, Nav, Footer, LoadingScreen } from './components';
import HomeView from './components/views/HomeView';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <RouterProvider>
        <ToastProvider>
          <div className="noise-overlay" />
          <CustomCursor />
          <main className="antialiased selection:bg-acid selection:text-deep min-h-screen flex flex-col">
            <Nav />
            <div className="flex-grow bg-deep">
              <HomeView />
            </div>
            <Footer />
          </main>
        </ToastProvider>
      </RouterProvider>
    </>
  );
}
