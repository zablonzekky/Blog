// export interface Blog {
//  _id?:string;
//  id: number;
//  title: string;
//  body: string;
// }
export interface Blog {
  _id?: string;
  title: string;
  body: string;
  createdAt?: Date;
  updatedAt?: Date;
}