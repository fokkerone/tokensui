export {
  NavigationProvider,
  useNavigation,
  type NavigationContextValue,
  type NavigationProviderProps,
} from "./navigation-context";

export {
  NavigationRoot,
  type NavigationRootProps,
} from "./navigation-root";

export {
  NavigationBrand,
  type NavigationBrandProps,
} from "./navigation-brand";

export {
  NavigationDesktop,
  type NavigationDesktopProps,
} from "./navigation-desktop";

export {
  NavigationItem,
  type NavigationItemProps,
} from "./navigation-item";

export {
  NavigationDivider,
  type NavigationDividerProps,
} from "./navigation-divider";

export {
  NavigationIcons,
  NavigationIconButton,
  NavigationCartIcon,
  type NavigationIconsProps,
  type NavigationIconButtonProps,
  type NavigationCartIconProps,
} from "./navigation-icons";

export {
  NavigationTrigger,
  type NavigationTriggerProps,
} from "./navigation-trigger";

export {
  NavigationMobile,
  NavigationMobileIcon,
  NavigationMobileDrawer,
  NavigationMobileItem,
  type NavigationMobileProps,
  type NavigationMobileIconProps,
  type NavigationMobileDrawerProps,
  type NavigationMobileItemProps,
} from "./navigation-mobile";

export {
  NavigationContent,
  type NavigationContentProps,
} from "./navigation-content";

export {
  NavigationMegaMenu,
  type NavigationMegaMenuProps,
} from "./navigation-megamenu";

export {
  NavigationHeader,
  type NavigationHeaderProps,
} from "./navigation-header";

import { NavigationRoot } from "./navigation-root";
import { NavigationBrand } from "./navigation-brand";
import { NavigationDesktop } from "./navigation-desktop";
import { NavigationItem } from "./navigation-item";
import { NavigationDivider } from "./navigation-divider";
import {
  NavigationIcons,
  NavigationIconButton,
  NavigationCartIcon,
} from "./navigation-icons";
import { NavigationTrigger } from "./navigation-trigger";
import {
  NavigationMobile,
  NavigationMobileIcon,
  NavigationMobileDrawer,
  NavigationMobileItem,
} from "./navigation-mobile";
import { NavigationContent } from "./navigation-content";
import { NavigationMegaMenu } from "./navigation-megamenu";
import { NavigationHeader } from "./navigation-header";

export const Navigation = Object.assign(NavigationRoot, {
  Header: NavigationHeader,
  Brand: NavigationBrand,
  Desktop: NavigationDesktop,
  Item: NavigationItem,
  Divider: NavigationDivider,
  Icons: NavigationIcons,
  IconButton: NavigationIconButton,
  CartIcon: NavigationCartIcon,
  Trigger: NavigationTrigger,
  Mobile: NavigationMobile,
  MobileIcon: NavigationMobileIcon,
  MobileDrawer: NavigationMobileDrawer,
  MobileItem: NavigationMobileItem,
  Content: NavigationContent,
  MegaMenu: NavigationMegaMenu,
});
