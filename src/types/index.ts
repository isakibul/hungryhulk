export interface MenuItem {
  _id: string;
  title: string;
  imageUrl: string;
  ratings: number;
  description?: string;
  price: string | number;
  category?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface BlogItem {
  _id: string;
  title: string;
  blogImageUrl: string;
  innerCoverURL?: string;
  subDescription?: string;
  description1?: string;
  description2?: string;
  description3?: string;
}

export interface ReviewItem {
  _id?: string;
  name: string;
  review: string;
  clientImageUrl: string;
}

export interface NavItem {
  title: string;
  path: string;
}

export interface LinkItem {
  title: string;
}
