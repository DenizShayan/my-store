import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";

export default function Home() {
  return (
    <main className="p-4 space-y-4">

      <Header/>

      <Hero/>

      <Categories/>


      <Products/>
 
 
      <footer className="border p-4 text-center">
        Footer
      </footer>

    </main>
  );
}