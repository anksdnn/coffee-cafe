// day1 of react
//without css
// function Header() {
//   return (
//   <>
//   <nav>
// <ul>

// <li><a href="/">Home</a></li>
// <li><a href="/about">About</a></li>
// <li><a href="/contact">Contact</a></li>

// </ul>

//   </nav>
  
  
//   </>
//   );
// }

// export default Header;





// 1.first approach: Use Tailwind CSS
// if you're using React + Tailwind CSS, you add styles using the className attribute instead of class.
// Here's your Header.jsx converted into a modern, responsive navigation bar.

function Header() {
  return (
    <>
      <nav className="bg-gray-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <ul className="flex justify-center space-x-8">
            <li>
              <a
                href="/"
                className="text-white text-lg font-medium hover:text-blue-400 transition duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="/about"
                className="text-white text-lg font-medium hover:text-blue-400 transition duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="/contact"
                className="text-white text-lg font-medium hover:text-blue-400 transition duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Header;






//2.  with tailwind css, second approach
// Even better: Use React Router
// If you're building a React app with React Router, avoid using <a> tags because they reload the page. Instead, use Link.
//starting the code>>

// import { Link } from "react-router-dom";
// function Header() {
//   return (
//     <nav className="bg-gray-900 shadow-lg">
//       <div className="max-w-7xl mx-auto px-6 py-4">
//         <ul className="flex justify-center space-x-8">
//           <li>
//             <Link to="/" className="text-white hover:text-blue-400">
//               Home
//             </Link>
//           </li>

//           <li>
//             <Link to="/about" className="text-white hover:text-blue-400">
//               About
//             </Link>
//           </li>

//           <li>
//             <Link to="/contact" className="text-white hover:text-blue-400">
//               Contact
//             </Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }
// export default Header;

// This is the recommended approach for React single-page applications because navigation happens without refreshing the browser.