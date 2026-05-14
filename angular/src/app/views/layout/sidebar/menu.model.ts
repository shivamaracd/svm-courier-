
export interface MenuItem {
  label: string;
  icon: string;
  link?: string;
  isActive: boolean;
  isTitle?: boolean;
  badge?: {
    variant: string;
    text: string;
  };
  parentId?: number;
  subItems?: SubMenuItem[];
}

export interface SubMenuItem {
  label: string;
  link: string;
  isActive: boolean;
  icon?: string;
  parentId?: number;
  subItems?: SubMenuItem[];
}
