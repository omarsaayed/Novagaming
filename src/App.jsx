import { CartProvider } from "react-use-cart";
import MainLayout from "./layout/mainLayout";
import { RouterProvider } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/homePage";
import CategoryPage from "./pages/categoryPage";
import ProductDetails from "./pages/ProductDetailsPage";
import BrowsePage from "./pages/BrowsePage";
import LoginPage from "./pages/LoginPage"
import Signuppage from "./pages/Signuppage"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ALLCart from "./Cart/ALLCart";
// Create a client
const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "category/:category", element: <CategoryPage /> },
      { path: "productdetails/:id", element: <ProductDetails /> },
      { path: "browse", element: <BrowsePage /> },
      { path: "cart", element: <ALLCart/> },
      { path: "Login", element: <LoginPage/> },
      { path: "Signup", element: <Signuppage/> },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
