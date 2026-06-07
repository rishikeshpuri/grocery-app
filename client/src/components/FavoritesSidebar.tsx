import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import {
  ArrowRightIcon,
  HeartIcon,
  XIcon,
  Trash2Icon,
} from "lucide-react";

const FavoritesSidebar = () => {
  const {
    items,
    removeFavorite,
    isFavoritesOpen,
    setIsFavoritesOpen,
  } = useFavorites();
  const navigate = useNavigate();

  if (!isFavoritesOpen) return null;

  return (
    <>
      <div
        onClick={() => setIsFavoritesOpen(false)}
        className="fixed inset-0 bg-black/40 z-50 transition-opacity"
      />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between p-5 border-b border-app-border">
          <div className="flex items-center gap-2">
            <HeartIcon className="size-5 text-app-orange" />
            <div>
              <h2 className="text-lg font-medium">Favorites</h2>
              <p className="text-xs text-app-text-light">
                {items.length} saved item{items.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsFavoritesOpen(false)}
            className="p-2 rounded-xl hover:bg-app-cream transition-colors"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <HeartIcon className="size-16 text-app-border mb-4" />
              <h3 className="text-lg font-medium mb-1">No favorites yet</h3>
              <p className="text-sm text-app-text-light">
                Tap the heart icon on a product to save it here.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item._id}
                className="flex gap-3 bg-app-cream/60 rounded-xl p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="size-16 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold truncate">{item.name}</h4>
                  <p className="text-xs text-app-text-light">
                    {item.price.toFixed(2)} / {item.unit}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setIsFavoritesOpen(false);
                        navigate(`/products/${item._id}`);
                      }}
                      className="text-sm text-app-green font-medium hover:text-app-green-light transition-colors"
                    >
                      View
                      <ArrowRightIcon className="size-4 inline-block ml-1" />
                    </button>
                    <button
                      onClick={() => removeFavorite(item._id)}
                      className="p-2 rounded-lg text-app-text-light hover:text-app-error transition-colors"
                    >
                      <Trash2Icon className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default FavoritesSidebar;
