import { ItemCardProps } from "../components/ItemCard";

export const allItems: ItemCardProps[] = [
  {
    id: "1",
    title: "iPhone 14 Pro",
    category: "Electronics",
    location: "Library Building, 2nd Floor",
    date: "Feb 20, 2026",
    imageUrl: "https://images.unsplash.com/photo-1718866033984-c3ddab9af2a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwZGV2aWNlJTIwbW9iaWxlfGVufDF8fHx8MTc3MTc2NTI3MHww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "lost"
  },
  {
    id: "2",
    title: "Blue Backpack",
    category: "Bags",
    location: "Main Cafeteria",
    date: "Feb 19, 2026",
    imageUrl: "https://images.unsplash.com/photo-1673505705687-dffbfd02b613?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMGJhZyUyMHRyYXZlbHxlbnwxfHx8fDE3NzE3NTk0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    status: "lost"
  },
  {
    id: "3",
    title: "Student ID Card",
    category: "ID Cards",
    location: "Computer Lab A",
    date: "Feb 18, 2026",
    imageUrl: "https://images.unsplash.com/photo-1661252142802-720b37712ad5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwSUQlMjBjYXJkfGVufDF8fHx8MTc3MTc2NTI3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "lost"
  },
  {
    id: "4",
    title: "MacBook Pro",
    category: "Electronics",
    location: "Engineering Building, Room 301",
    date: "Feb 21, 2026",
    imageUrl: "https://images.unsplash.com/photo-1642943038577-eb4a59549766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxNjU4NDM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    status: "found"
  },
  {
    id: "5",
    title: "Chemistry Textbook",
    category: "Books",
    location: "Science Library",
    date: "Feb 20, 2026",
    imageUrl: "https://images.unsplash.com/photo-1707586234446-a1338e496161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9va3MlMjBzdHVkeSUyMGJvb2tzfGVufDF8fHx8MTc3MTc2NTI3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "found"
  },
  {
    id: "6",
    title: "Wireless Earbuds",
    category: "Electronics",
    location: "Student Center",
    date: "Feb 19, 2026",
    imageUrl: "https://images.unsplash.com/photo-1667178173387-7e0cb51c0b4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJidWRzJTIwaGVhZHBob25lcyUyMHdpcmVsZXNzfGVufDF8fHx8MTc3MTc2NTI3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    status: "found"
  },
];

export const getLostItems = () => allItems.filter(item => item.status === "lost");
export const getFoundItems = () => allItems.filter(item => item.status === "found");
export const getItemById = (id: string) => allItems.find(item => item.id === id);
export const getItemsByCategory = (category: string) => 
  allItems.filter(item => item.category.toLowerCase() === category.toLowerCase());
