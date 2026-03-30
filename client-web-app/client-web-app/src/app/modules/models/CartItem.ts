export interface CartItem {
  _id: string;
  qty: number;
  product: {
    _id: string;
    name: string;
    unitprice: number;
  };
}
