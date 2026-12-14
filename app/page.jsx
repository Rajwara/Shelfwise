import Bookshelf from '@/components/bookshelf/Bookshelf';

export const metadata = {
  title: { absolute: 'My library — Shelfwise' },
};

export default function HomePage() {
  return <Bookshelf brand="Shelfwise" user="Stephan" ctaLabel="Buy" />;
}
