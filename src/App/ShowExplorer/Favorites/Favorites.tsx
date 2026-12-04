import { memo, useCallback } from "react";

import type { ShowGridProps } from "../components/ShowGrid/ShowGrid";
import type { FavoritesModel } from "../types";
import {
  FavoritesDrawer,
  type FavoritesDrawerProps,
} from "./FavoritesDrawer/FavoritesDrawer";
import { FavoritesList } from "./FavoritesList/FavoritesList";
import { FavoritesNotice } from "./FavoritesNotice/FavoritesNotice";
import { FavoritesTrigger } from "./FavoritesTrigger/FavoritesTrigger";
import { usePresenter } from "./logic/usePresenter";

import styles from "./Favorites.module.css";

interface FavoritesProps {
  model: FavoritesModel;
  getCardVariant: ShowGridProps["getCardVariant"];
}

export const Favorites = memo(({ model, getCardVariant }: FavoritesProps) => {
  const { isOpen, panelId, trigger, drawer, open, close } = usePresenter(
    model.refresh,
  );

  const renderContent = useCallback<FavoritesDrawerProps["renderContent"]>(
    (contentKey, closeButton) => (
      <>
        {contentKey !== null && (
          <FavoritesList
            key={contentKey}
            model={model}
            getCardVariant={getCardVariant}
            closeButton={closeButton}
          />
        )}
        <FavoritesNotice model={model} active={contentKey !== null} />
      </>
    ),
    [model, getCardVariant],
  );

  return (
    <div className={styles.root}>
      <FavoritesTrigger
        model={model}
        ref={trigger}
        isOpen={isOpen}
        panelId={panelId}
        onOpen={open}
      />
      <FavoritesNotice model={model} active={!isOpen} />
      <FavoritesDrawer
        ref={drawer}
        panelId={panelId}
        onClose={close}
        renderContent={renderContent}
      />
    </div>
  );
});
