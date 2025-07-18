import { useState, FC } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from './header.module.css'; // Import the CSS module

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
  { href: "/lp", label: "Club Membership" },
];

const Header: FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const handleSubmenuToggle = (label: string) => {
    if (openSubmenu === label) {
      setOpenSubmenu(null);
    } else {
      setOpenSubmenu(label);
    }
  };

  return (
    <>
      <header className={styles.etL}>
        <div className="et_builder_inner_content et_pb_gutters3">
          <div className="et_pb_section et_pb_section_0_tb_header et_pb_fullwidth_section et_section_regular et_pb_section--with-menu">
            <div className={`${styles.et_pb_fullwidth_menu} ${styles.et_pb_fullwidth_menu_0_tb_header} et_pb_bg_layout_light et_pb_text_align_left et_dropdown_animation_fade et_pb_fullwidth_menu--with-logo et_pb_fullwidth_menu--style-left_aligned`}>
              <div className={`${styles.et_pb_row} clearfix`}>
                <div className={styles.et_pb_menu__logo_wrap}>
                  <div className={styles.et_pb_menu__logo}>
                    <Link href="/">
                      <Image
                        decoding="async"
                        width="480"
                        height="83"
                        src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
                        alt="Kisstech Logo"
                        className="wp-image-14"
                      />
                    </Link>
                  </div>
                </div>

                <div className={styles.et_pb_menu__wrap}>
                  <div className={styles.et_pb_menu__menu}>
                    <nav className={`${styles.etMenuNav} fullwidth-menu-nav`}>
                      <ul id="menu-main" className={`${styles.etMenu} fullwidth-menu nav`}>
                        {NAV_ITEMS.map((item, index) => (
                          <li
                            key={index}
                            className={`menu-item menu-item-type-post_type menu-item-object-page ${item.submenu ? styles.menuItemHasChildren : ''}`}
                          >
                            <Link href={item.href}>
                              {item.label}
                            </Link>
                            {item.submenu && (
                              <ul className={styles.subMenu}>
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

                  <div className={styles.et_mobile_nav_menu}>
                    <div className={`${styles.mobile_nav} ${mobileMenuOpen ? 'open' : 'closed'}`}>
                      <span
                        className={styles.mobile_menu_bar}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      ></span>
                    </div>
                  </div>
                </div>

                <div className="et_pb_menu__right-area">
                  <Link href="/join-club" className={styles.joinClubButton}>
                    Join the Club
                  </Link>
                </div>

              </div>

              {/* Mobile Menu */}
              {mobileMenuOpen && (
                <div className={`${styles.et_mobile_menu} ${mobileMenuOpen ? styles.open : ''}`}>
                  <ul>
                    {NAV_ITEMS.map((item, index) => (
                      <li key={index} className={item.submenu ? styles.menuItemHasChildren : ''}>
                        {item.submenu ? (
                          <a onClick={() => handleSubmenuToggle(item.label)} style={{ cursor: 'pointer' }}>
                            {item.label}
                          </a>
                        ) : (
                          <Link href={item.href} onClick={() => setMobileMenuOpen(false)}>
                            {item.label}
                          </Link>
                        )}
                        {item.submenu && openSubmenu === item.label && (
                          <ul className={styles.subMenu}>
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
                    <li>
                      <Link href="/join-club" className={styles.joinClubButton} onClick={() => setMobileMenuOpen(false)}>
                        Join the Club
                      </Link>
                    </li>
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
