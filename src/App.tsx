import React, { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar, type AppRoute } from './components/Navbar';
import {
  auth,
  checkIsAdminUser,
  isBootstrappedAdminUser,
  onAuthStateChanged,
  type User,
} from './lib/firebase';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ManifestoPage } from './pages/ManifestoPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { RegisterPage } from './pages/RegisterPage';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/manifesto',
  '/leadership',
  '/programmes',
  '/register',
  '/contact',
  '/admin',
];

function getInitialRoute(): AppRoute {
  const path = window.location.pathname as AppRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isBootstrappedAdmin, setIsBootstrappedAdmin] = useState(false);
  const [adminCheckDone, setAdminCheckDone] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (!currentUser) {
        setIsAdmin(false);
        setIsBootstrappedAdmin(false);
        setAdminCheckDone(true);
        return;
      }

      setAdminCheckDone(false);
      setIsBootstrappedAdmin(isBootstrappedAdminUser(currentUser));
      checkIsAdminUser(currentUser)
        .then((adminFlag) => {
          setIsAdmin(adminFlag);
        })
        .catch(() => {
          setIsAdmin(false);
        })
        .finally(() => {
          setAdminCheckDone(true);
        });
    });

    return unsubscribe;
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141A16]">
        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="flex-1">
          {route === '/' && <HomePage onNavigate={navigate} />}
          {route === '/manifesto' && <ManifestoPage onNavigate={navigate} />}
          {route === '/leadership' && <LeadershipPage onNavigate={navigate} />}
          {route === '/programmes' && <ProgrammesPage onNavigate={navigate} />}
          {route === '/register' && <RegisterPage user={user} authReady={authReady} />}
          {route === '/contact' && <ContactPage user={user} authReady={authReady} />}
          {route === '/admin' && (
            <AdminPage
              user={user}
              authReady={authReady}
              isAdmin={isAdmin}
              isBootstrappedAdmin={isBootstrappedAdmin}
              adminCheckDone={adminCheckDone}
            />
          )}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </ErrorBoundary>
  );
}
