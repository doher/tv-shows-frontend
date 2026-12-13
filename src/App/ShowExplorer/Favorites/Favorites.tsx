import { memo, useCallback } from "react";

import {
  FavoritesDrawer,
  type FavoritesDrawerProps,
} from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesList } from "./FavoritesList/FavoritesList";
import { FavoritesNotice } from "./FavoritesNotice/FavoritesNotice";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

import styles from "./Favorites.module.css";

export const Favorites = memo(() => {
  const { isOpen, panelId, trigger, drawer, open, close } = usePresenter();

  const renderContent = useCallback<FavoritesDrawerProps["renderContent"]>(
    (contentKey, closeButton) => (
      <>
        {contentKey !== null && (
          <FavoritesList key={contentKey} closeButton={closeButton} />
        )}
        <FavoritesNotice active={contentKey !== null} />
      </>
    ),
    [],
  );

  return (
    <div className={styles.root}>
      <FavoritesTrigger
        ref={trigger}
        isOpen={isOpen}
        panelId={panelId}
        onOpen={open}
      />
      <FavoritesNotice active={!isOpen} />
      <FavoritesDrawer
        ref={drawer}
        panelId={panelId}
        onClose={close}
        renderContent={renderContent}
      />
    </div>
  );
});
