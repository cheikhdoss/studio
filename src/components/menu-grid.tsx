import { menuItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { FullMenuItem } from '@/lib/types';
import { MenuCard } from './menu-card';
import { AnimationOnScroll } from './animation-on-scroll';

export function MenuGrid() {
  const fullMenu: FullMenuItem[] = menuItems.map(item => {
    const imageInfo = PlaceHolderImages.find(p => p.id === item.id);
    return {
      ...item,
      image: imageInfo?.imageUrl || '',
      imageHint: imageInfo?.imageHint || '',
    };
  });

  const mainMenuItems = fullMenu.filter(item => !item.isVariant);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {mainMenuItems.map((item, index) => (
        <AnimationOnScroll key={item.id} index={index}>
          <MenuCard item={item} />
        </AnimationOnScroll>
      ))}
    </div>
  );
}
