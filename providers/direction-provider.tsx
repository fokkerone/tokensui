'use client';

import { DirectionProvider as BaseDirectionProvider } from '@base-ui/react/direction-provider';

const DirectionProvider = ({ children }: { children: React.ReactNode }) => {
  return <BaseDirectionProvider direction="ltr">{children}</BaseDirectionProvider>;
};

export { DirectionProvider };
