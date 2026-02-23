import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { BrowsePage } from "./pages/BrowsePage";
import { PostPage } from "./pages/PostPage";
import { MessagesPage } from "./pages/MessagesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ItemDetailPage } from "./pages/ItemDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "browse",
        Component: BrowsePage,
      },
      {
        path: "post",
        Component: PostPage,
      },
      {
        path: "messages",
        Component: MessagesPage,
      },
      {
        path: "profile",
        Component: ProfilePage,
      },
      {
        path: "item/:id",
        Component: ItemDetailPage,
      },
    ],
  },
]);
