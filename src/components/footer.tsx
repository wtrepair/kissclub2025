import Link from "next/link";
import { FC } from "react";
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

const SOCIAL_LINKS = [
  {
    platform: "facebook",
    href: "#",
    title: "Follow on Facebook",
    className: "et-social-facebook",
  },
  {
    platform: "twitter", 
    href: "#",
    title: "Follow on X",
    className: "et-social-twitter",
  },
  {
    platform: "youtube",
    href: "#", 
    title: "Follow on Youtube",
    className: "et-social-youtube",
  },
];

const Footer: FC = () => {
  return (
    <>
      <Head>
        {/* Footer specific styles */}
        <link rel="stylesheet" href="/styles/footer.css" />
        <style jsx global>{`
          /* Inline fallback styles to ensure background color is applied */
          footer.et-l.et-l--footer {
            background-color: #2A3A8C !important;
            padding: 40px 0 !important;
          }
          
          footer.et-l.et-l--footer .et_builder_inner_content {
            background-color: #2A3A8C !important;
          }
          
          footer.et-l.et-l--footer .et_pb_section {
            background-color: #2A3A8C !important;
          }
          
          .et_pb_section_0_tb_footer {
            background-color: #2A3A8C !important;
          }
          
          .dsm-menu a {
            color: #ffffff !important;
          }
          
          .et_pb_text_0_tb_footer,
          .et_pb_text_0_tb_footer .et_pb_text_inner {
            color: #ffffff !important;
          }
          
          .et_pb_social_icon a {
            background-color: #FFFFFF !important;
            color: #2A3A8C !important;
          }
        `}</style>
      </Head>
      
      <footer 
        className="et-l et-l--footer"
        style={{ backgroundColor: '#2A3A8C' }}
      >
        <div 
          className="et_builder_inner_content et_pb_gutters3"
          style={{ backgroundColor: '#2A3A8C' }}
        >
          <div 
            className="et_pb_section et_pb_section_0_tb_footer et_pb_with_background et_section_regular"
            style={{ backgroundColor: '#2A3A8C', padding: '40px 0' }}
          >
            <div className="et_pb_row et_pb_row_0_tb_footer">
              
              {/* Navigation Menu Column */}
              <div className="et_pb_column et_pb_column_1_4 et_pb_column_0_tb_footer et_pb_css_mix_blend_mode_passthrough">
                <div className="et_pb_module dsm_menu dsm_menu_0_tb_footer et_pb_text_align_left et_pb_bg_layout_light">
                  <div className="et_pb_module_inner">
                    <nav className="dsm-menu-container" role="navigation" itemScope itemType="http://schema.org/SiteNavigationElement">
                      <ul id="menu-main-1" className="dsm-menu dsm-menu-style-type-disc dsm-menu-layout-vertical">
                        {NAV_ITEMS.map((item, index) => (
                          <li
                            key={index}
                            className={`menu-item menu-item-type-post_type menu-item-object-page ${
                              item.submenu ? 'menu-item-has-children' : ''
                            }`}
                          >
                            <Link href={item.href} itemProp="url">
                              <span itemProp="name" style={{ color: '#ffffff' }}>{item.label}</span>
                            </Link>
                            {item.submenu && (
                              <ul className="sub-menu">
                                {item.submenu.map((subItem, subIndex) => (
                                  <li key={subIndex} className="menu-item menu-item-type-post_type menu-item-object-page">
                                    <Link href={subItem.href} itemProp="url">
                                      <span itemProp="name" style={{ color: '#ffffff' }}>{subItem.label}</span>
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
                </div>
              </div>

              {/* Logo Column */}
              <div className="et_pb_column et_pb_column_1_4 et_pb_column_1_tb_footer et_pb_css_mix_blend_mode_passthrough">
                <div className="et_pb_module et_pb_image et_pb_image_0_tb_footer">
                  <span className="et_pb_image_wrap">
                    <img
                      loading="lazy"
                      decoding="async"
                      width="480"
                      height="83"
                      src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
                      alt="Kisstech Logo"
                      title="LogoKisstech-03"
                      srcSet="/wp-content/uploads/2025/04/LogoKisstech-03.png 480w, /wp-content/uploads/2025/04/LogoKisstech-03-300x52.png 300w"
                      sizes="(max-width: 480px) 100vw, 480px"
                      className="wp-image-14"
                      style={{ 
                        filter: 'saturate(0%) brightness(191%)',
                        maxWidth: '100%',
                        height: 'auto'
                      }}
                    />
                  </span>
                </div>
              </div>

              {/* Social Media Column */}
              <div className="et_pb_column et_pb_column_1_4 et_pb_column_2_tb_footer et_pb_css_mix_blend_mode_passthrough">
                <ul className="et_pb_module et_pb_social_media_follow et_pb_social_media_follow_0_tb_footer clearfix et_pb_bg_layout_light">
                  {SOCIAL_LINKS.map((social, index) => (
                    <li
                      key={index}
                      className={`et_pb_social_media_follow_network_${index}_tb_footer et_pb_social_icon et_pb_social_network_link ${social.className}`}
                    >
                      <a
                        href={social.href}
                        className="icon et_pb_with_border"
                        title={social.title}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: '#ffffff',
                          color: '#2A3A8C',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          display: 'inline-block',
                          textAlign: 'center',
                          lineHeight: '36px',
                          border: '2px solid #ffffff'
                        }}
                      >
                        <span className="et_pb_social_media_follow_network_name" aria-hidden="true">
                          Follow
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Copyright Column */}
              <div className="et_pb_column et_pb_column_1_4 et_pb_column_3_tb_footer et_pb_css_mix_blend_mode_passthrough et-last-child">
                <div className="et_pb_module et_pb_text et_pb_text_0_tb_footer et_pb_text_align_left et_pb_bg_layout_dark">
                  <div className="et_pb_text_inner" style={{ color: '#ffffff' }}>
                    All rights reserved. 2025 Kisstech
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
