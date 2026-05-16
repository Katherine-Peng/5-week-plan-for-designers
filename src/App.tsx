import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { CommitmentBox } from './components/CommitmentBox';
import { WeekOverview } from './components/WeekOverview';
import { Weeks } from './components/Weeks';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <CommitmentBox />
        <WeekOverview />
        <Weeks />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
