import { FC } from "react";
import Header from "../components/header";
import Footer from "../components/footer";

const TestPage: FC = () => {
  return (
    <div>
      <Header />
      <main style={{ padding: "20px", marginTop: "100px", minHeight: "60vh" }}>
        <h1>Test Page</h1>
        <p>This is a test page to verify that both the header and footer from the WordPress site are correctly integrated.</p>
        <p>Both components should look exactly like those in public/index.html</p>
        
        <h2>Header Features to Test:</h2>
        <ul>
          <li>Logo should be visible and clickable</li>
          <li>Navigation menu should be visible with proper styling</li>
          <li>Services dropdown should work on hover</li>
          <li>Mobile menu should work on smaller screens</li>
          <li>All fonts should load correctly (Poppins, Montserrat, Mulish)</li>
          <li>Colors should match the original (red text for nav links)</li>
        </ul>

        <h2>Footer Features to Test:</h2>
        <ul>
          <li>Blue background (#2A3A8C) should be visible</li>
          <li>Navigation menu should be visible with white text</li>
          <li>Logo should appear with grayscale filter effect</li>
          <li>Social media icons should be circular with white background</li>
          <li>Copyright text should be visible in white</li>
          <li>Responsive layout should work on different screen sizes</li>
        </ul>

        <h2>Content Area</h2>
        <p>This content area demonstrates that the footer appears at the bottom of the page content. The footer should have a dark blue background with white text and properly styled social media icons.</p>
        
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </main>
      <Footer />
    </div>
  );
};

export default TestPage; 