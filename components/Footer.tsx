export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-6 text-center text-gray-700 dark:text-gray-300">
        © {new Date().getFullYear()} BookingApp. All rights reserved.
      </div>
    </footer>
  );
}
