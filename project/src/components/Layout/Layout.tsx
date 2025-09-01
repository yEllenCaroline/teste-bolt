import React from 'react';
import { Header } from './Header';
import { Container } from './Container';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main id="main-content" className="py-6 sm:py-8 lg:py-12">
        <Container>
          {children}
        </Container>
      </main>
    </div>
  );
};