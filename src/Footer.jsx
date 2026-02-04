import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Fitwell. All rights reserved.</span>
      <span>
        <a href="#">Privacy Policy</a> | <a href="#">Terms</a> | <a href="#">Contact</a>
      </span>
    </footer>
  );
} 