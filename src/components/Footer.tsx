const Footer: React.FC = () => {
  return (
    <footer className="py-6 bg-gray-800 text-white text-center">
      <p>
        © {new Date().getFullYear()} The DreamChapters. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
