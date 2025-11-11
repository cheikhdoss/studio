import { menuItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { FullMenuItem } from '@/lib/types';
import { MenuCard } from './menu-card';

export function MenuGrid() {
  const fullMenu: FullMenuItem[] = menuItems.map(item => {
    const imageInfo = PlaceHolderImages.find(p => p.id === item.id);
    return {
      ...item,
      image: imageInfo?.imageUrl || '',
      imageHint: imageInfo?.imageHint || '',
    };
  });

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {fullMenu.map(item => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}
