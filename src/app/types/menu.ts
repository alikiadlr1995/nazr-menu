export interface MenuField {
  display: boolean;
  required: boolean;
  type: "string" | "mobile" | "integer" | "combo";
  title: string;
}

export interface MenuFields {
  name: MenuField;
  phone: MenuField;
  price: MenuField;
  address: MenuField;
  father_name: MenuField;
  child_name: MenuField;
  city: MenuField;
  province: MenuField;
  country: MenuField;
  sex: MenuField;
}

export interface MenuItem {
  id: number;
  id_parent: number;
  Note: string;
  Special: boolean;
  CanHeader: boolean;
  FirestPag: boolean;
  IconUrl: string;
  title: string;
  slug: string;
  is_discrete: boolean;
  unit_price: number;
  description: string;
  fields: MenuFields;
  children?: MenuItem[] | null;
}

export type MenuData = MenuItem[];
