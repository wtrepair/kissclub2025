import { useState, FC } from "react";
import Link from "next/link";
import Head from "next/head";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "#",
    label: "Services",
    submenu: [
      { href: "/domainmail", label: "DomainMail" },
      { href: "/ringsuite", label: "RingSuite" },
      { href: "/contentpilot", label: "ContentPilot" },
      { href: "/paywise", label: "PayWise" },
    ],
  },
  { href: "/lp", label: "Club Membership LP" },
];

const Header: FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <Head>
        {/* Google Fonts - Same as original WordPress site */}
        <link
          href="https://fonts.googleapis.com/css?family=Poppins:100,100italic,200,200italic,300,300italic,regular,italic,500,500italic,600,600italic,700,700italic,800,800italic,900,900italic|Montserrat:100,200,300,regular,500,600,700,800,900,100italic,200italic,300italic,italic,500italic,600italic,700italic,800italic,900italic|Mulish:200,300,regular,500,600,700,800,900,200italic,300italic,italic,500italic,600italic,700italic,800italic,900italic&subset=latin,latin-ext&display=swap"
          rel="stylesheet"
        />
        {/* Header specific styles */}
        <link rel="stylesheet" href="/styles/header.css" />
        <style jsx global>{`
          /* Inline fallback styles to ensure dropdown arrow works */
          .menu-item-has-children > a {
            position: relative !important;
            padding-right: 25px !important;
            display: inline-block !important;
          }
          
          .menu-item-has-children > a:after {
            font-family: ETmodules, Arial, sans-serif !important;
            content: "3" !important;
            font-size: 16px !important;
            position: absolute !important;
            right: -10px !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            font-weight: 800 !important;
            color: #E02B20 !important;
            line-height: 1 !important;
            width: 16px !important;
            height: 16px !important;
            display: inline-block !important;
          }
          
          /* Fallback if ETmodules font fails */
          @supports not (font-family: ETmodules) {
            .menu-item-has-children > a:after {
              content: "▼" !important;
              font-family: Arial, sans-serif !important;
              font-size: 12px !important;
            }
          }
          
          .sub-menu {
            position: absolute !important;
            top: 100% !important;
            left: 0 !important;
            z-index: 9999 !important;
            background: #fff !important;
            border-top: 3px solid #2ea3f2 !important;
            box-shadow: 0 2px 5px rgba(0,0,0,.1) !important;
            visibility: hidden !important;
            opacity: 0 !important;
            width: 240px !important;
            padding: 20px 0 !important;
          }
          
          .menu-item-has-children:hover > .sub-menu {
            visibility: visible !important;
            opacity: 1 !important;
          }
          
          .sub-menu li a {
            color: #E02B20 !important;
            padding: 6px 20px !important;
            display: block !important;
            width: 200px !important;
          }
          
          .sub-menu li a:hover {
            background-color: rgba(0,0,0,.03) !important;
            opacity: 0.7 !important;
          }
        `}</style>
      </Head>
      
      <header className="et-l et-l--header">
        <div className="et_builder_inner_content et_pb_gutters3">
          <div className="et_pb_section et_pb_section_0_tb_header et_pb_fullwidth_section et_section_regular et_pb_section--with-menu">
            <div className="et_pb_module et_pb_fullwidth_menu et_pb_fullwidth_menu_0_tb_header et_pb_bg_layout_light et_pb_text_align_left et_dropdown_animation_fade et_pb_fullwidth_menu--with-logo et_pb_fullwidth_menu--style-left_aligned">
              <div className="et_pb_row clearfix">
                <div className="et_pb_menu__logo-wrap">
                  <div className="et_pb_menu__logo">
                    <Link href="/">
                      <img
                        decoding="async"
                        width="480"
                        height="83"
                        src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
                        alt="Kisstech Logo"
                        srcSet="/wp-content/uploads/2025/04/LogoKisstech-03.png 480w, /wp-content/uploads/2025/04/LogoKisstech-03-300x52.png 300w"
                        sizes="(max-width: 480px) 100vw, 480px"
                        className="wp-image-14"
                      />
                    </Link>
                  </div>
                </div>
                
                <div className="et_pb_menu__wrap">
                  <div className="et_pb_menu__menu">
                    <nav className="et-menu-nav fullwidth-menu-nav">
                      <ul id="menu-main" className="et-menu fullwidth-menu nav">
                        {NAV_ITEMS.map((item, index) => (
                          <li
                            key={index}
                            className={`menu-item menu-item-type-post_type menu-item-object-page ${
                              item.submenu ? 'menu-item-has-children' : ''
                            }`}
                          >
                            <Link 
                              href={item.href}
                              style={item.submenu ? { 
                                position: 'relative', 
                                paddingRight: '25px',
                                display: 'inline-block'
                              } : {}}
                            >
                              {item.label}
                            </Link>
                            {item.submenu && (
                              <ul className="sub-menu">
                                {item.submenu.map((subItem, subIndex) => (
                                  <li key={subIndex} className="menu-item menu-item-type-post_type menu-item-object-page">
                                    <Link href={subItem.href}>
                                      {subItem.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                  
                  <div className="et_mobile_nav_menu">
                    <div className={`mobile_nav ${mobileMenuOpen ? 'open' : 'closed'}`}>
                      <span
                        className="mobile_menu_bar"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{ cursor: 'pointer' }}
                      ></span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Mobile Menu */}
              {mobileMenuOpen && (
                <div className="et_mobile_menu open">
                  <ul>
                    {NAV_ITEMS.map((item, index) => (
                      <li key={index} className={item.submenu ? 'menu-item-has-children' : ''}>
                        <Link href={item.href} onClick={() => setMobileMenuOpen(false)}>
                          {item.label}
                        </Link>
                        {item.submenu && (
                          <ul>
                            {item.submenu.map((subItem, subIndex) => (
                              <li key={subIndex}>
                                <Link href={subItem.href} onClick={() => setMobileMenuOpen(false)}>
                                  {subItem.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
