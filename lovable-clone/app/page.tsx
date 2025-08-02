import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import WorkspaceSection from '@/components/WorkspaceSection';
import CommunitySection from '@/components/CommunitySection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WorkspaceSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
