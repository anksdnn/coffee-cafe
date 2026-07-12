// import Footer from "./components/Footer";
// import Header from "./components/Header";
// import Page from "./components/Page";

// function App() {
//   return (
//     <div>
//       <Header />
//       <h1>Welcome to React</h1>
//       <p>This is my first React application.</p>


//       <Page />      
//       <Footer />

//     </div>
//   );
// }

// export default App;








import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-[#2C1810] via-[#4E342E] to-[#1B1B1B] flex items-center">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">

          
          <div>
            <span className="bg-amber-500 text-black px-4 py-2 rounded-full text-sm font-semibold">
              ☕ Premium Coffee Experience
            </span>

            <h1 className="text-6xl font-extrabold text-white mt-6 leading-tight">
              Freshly Brewed
              <span className="text-amber-400"> Coffee </span>
              Every Day
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-8">
              Discover handcrafted coffee made from premium beans sourced
              from around the world. Relax with delicious beverages,
              desserts, and an unforgettable café experience.
            </p>

            <div className="flex gap-5 mt-10">
              <button className="bg-amber-500 text-black px-8 py-4 rounded-xl font-semibold hover:bg-amber-400 transition duration-300 shadow-lg">
                Order Now
              </button>

              <button className="border border-amber-500 text-amber-400 px-8 py-4 rounded-xl hover:bg-amber-500 hover:text-black transition duration-300">
                Explore Menu
              </button>
            </div>

            <div className="flex gap-12 mt-12">
              <div>
                <h2 className="text-4xl font-bold text-amber-400">50+</h2>
                <p className="text-gray-400">Coffee Varieties</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-amber-400">20K+</h2>
                <p className="text-gray-400">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-amber-400">15+</h2>
                <p className="text-gray-400">Professional Baristas</p>
              </div>
            </div>
          </div>


          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900"
              alt="Coffee"
              className="rounded-3xl shadow-2xl w-full max-w-lg hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;





