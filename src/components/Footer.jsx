//without css
// function Footer() {
//   return (
//     <footer>
//       <h3>AnkitaAppHub</h3>
//       <p>© 2026 All Rights Reserved.</p>
//     </footer>
//   );
// }

// export default Footer;


function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <h3 className="text-2xl font-bold text-blue-400">
          AnkitaAppHub
        </h3>

        <p className="text-gray-400 text-sm mt-2 md:mt-0">
          © 2026 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;