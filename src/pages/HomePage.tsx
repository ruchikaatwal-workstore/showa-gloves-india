import { KineticBentoHero } from '../components/KineticBentoHero';
import { FourWeekTrialSection } from '../components/FourWeekTrialSection';
import type { CategoryId, ShowaProduct } from '../data/products';

export type PageId = 'home' | 'about' | 'applications' | 'products' | 'blogs';

interface HomePageProps {
  trunkSkus: string[];
  onToggleTrunk: (sku: string) => void;
  onInspectProduct: (product: ShowaProduct) => void;
  onOpenTrunk: (territory?: string) => void;
  onJumpCategory: (cat: CategoryId) => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({
  trunkSkus,
  onToggleTrunk,
  onInspectProduct,
  onOpenTrunk,
  onJumpCategory,
  onNavigate,
}: HomePageProps) {
  return (
    <div>
      <KineticBentoHero
        trunkSkus={trunkSkus}
        onToggleTrunk={onToggleTrunk}
        onInspectProduct={onInspectProduct}
        onOpenTrunk={onOpenTrunk}
        onJumpCategory={onJumpCategory}
        onOpenApplications={() => onNavigate('applications')}
      />

      <FourWeekTrialSection onOpenTrunk={onOpenTrunk} />
    </div>
  );
}
