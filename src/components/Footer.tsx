import { portfolioData } from "../data/portfoliodata";

function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
      <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
    </footer>
  );
}

export default Footer;
