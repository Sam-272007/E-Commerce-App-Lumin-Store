import { useCartContext } from '../context/CartContext';

export const useWishlist = () => {
  const { wishlistItems, toggleWishlist } = useCartContext();
  return { wishlistItems, toggleWishlist };
};
