import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Uygulama hatasi yakalandi:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-emerald-50 text-center">
          <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-xl border border-emerald-200 space-y-4">
            <h1 className="text-xl font-extrabold text-gray-900">
              Bugün Ne Pişirsem!
            </h1>
            <p className="text-sm text-gray-600">
              Sayfa yüklenirken geçici bir sorun oluştu. Aşağıdaki düğmeye dokunarak uygulamayı yenileyebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
            >
              Yeniden Yükle
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
