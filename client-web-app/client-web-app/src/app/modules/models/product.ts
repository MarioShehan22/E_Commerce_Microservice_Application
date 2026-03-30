export interface Product {
  _id: string;
  description: string;
  qty: number;
  images: string[];
  spec: string[];
  unitprice: number;
  productCategory: string; // or ProductCategory type
}
