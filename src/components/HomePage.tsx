import { Title } from 'animal-island-ui';
import { HeroScene } from './illustrations';
import TripPreparation from './TripPreparation';

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero" aria-label="珠海长隆小旅行">
        <div className="hero-backdrop" aria-hidden="true">
          <HeroScene />
        </div>

        <div className="hero-copy">
          <Title size="large" color="app-green" variant="ribbon">
            珠海长隆 · 三天两晚
          </Title>

        </div>

        <div className="hero-visual">
          <TripPreparation />
        </div>
      </section>
    </div>
  );
}
