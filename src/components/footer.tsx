import Link from "next/link";
import { FC } from "react";
import Head from "next/head";
import Image from "next/image";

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
        {/* ETmodules font for social icons */}
        <style jsx global>{`
          /* Footer container and background */
          .et-l.et-l--footer {
            background-color: #2A3A8C !important;
            padding: 40px 0 !important;
          }
          
          .et_pb_section_0_tb_footer.et_pb_section,
          .et_pb_section_0_tb_footer {
            background-color: #2A3A8C !important;
            padding: 40px 0 !important;
          }
          
          footer.et-l.et-l--footer {
            background-color: #2A3A8C !important;
          }
          
          footer.et-l.et-l--footer .et_builder_inner_content {
            background-color: #2A3A8C !important;
          }
          
          footer.et-l.et-l--footer .et_pb_section {
            background-color: #2A3A8C !important;
          }
          
          .et_pb_with_background {
            background-color: #2A3A8C !important;
          }
          
          /* Row layout - updated to flexbox */
          .et_pb_row_0_tb_footer {
            display: flex !important;
            flex-wrap: wrap !important;
            width: 80% !important;
            max-width: 1080px !important;
            margin: auto !important;
            position: relative !important;
          }
          
          .et_pb_column {
            position: relative !important;
            background-size: cover !important;
            background-position: center !important;
            border-radius: 0 !important;
            transition: all 0.3s !important;
            margin-bottom: 0 !important;
            min-height: 1px !important;
          }
          
          /* Column widths - updated */
          .et_pb_column_1_4 {
            width: 23.25% !important;
            margin-right: 5.5% !important;
            padding: 20px 0 !important;
          }
          
          .et_pb_column.et-last-child,
          .et_pb_column:last-child {
            margin-right: 0 !important;
          }
          
          /* Navigation menu styles - updated colors */
          .dsm-menu-container {
            width: 100% !important;
          }
          
          .dsm-menu {
            list-style: none !important;
            margin: 0 !important;
            padding: 0 !important;
            display: flex !important;
            flex-direction: column !important;
          }
          
          .dsm-menu li {
            margin: 0 !important;
            padding: 0 !important;
            position: relative !important;
          }
          
          .dsm-menu a {
            color: #ffffff !important;
            text-decoration: none !important;
            display: block !important;
            padding: 5px 0 !important;
            font-size: 14px !important;
            font-weight: 400 !important;
          }
          
          .dsm-menu a:hover {
            opacity: 0.8 !important;
            color: #ffffff !important;
          }
          
          .dsm-menu .sub-menu {
            display: block !important;
            position: static !important;
            padding: 0 0 0 20px !important;
            margin: 5px 0 0 0 !important;
            width: auto !important;
            background: none !important;
            border: none !important;
            box-shadow: none !important;
            opacity: 1 !important;
            visibility: visible !important;
          }
          
          .dsm-menu .menu-item-has-children > a:after,
          .dsm-menu .menu-item-has-children > a:before {
            display: none !important;
          }
          
          .dsm-menu .sub-menu li {
            list-style-type: disc !important;
            margin-left: 1em !important;
          }
          
          /* Logo styles */
          .et_pb_image_wrap img {
            filter: saturate(0%) brightness(191%) !important;
            max-width: 100% !important;
            height: auto !important;
          }
          
          /* Social media styles - simplified */
          .et_pb_social_media_follow {
            list-style: none !important;
            margin: 0 !important;
            padding: 0 !important;
            display: flex !important;
            flex-wrap: wrap !important;
          }
          
          .et_pb_social_media_follow li {
            margin: 0 10px 10px 0 !important;
            padding: 0 !important;
          }
          
          .et_pb_social_icon a {
            display: inline-block !important;
            width: 40px !important;
            height: 40px !important;
            border-radius: 50% !important;
            text-align: center !important;
            line-height: 36px !important;
            color: #2A3A8C !important;
            text-decoration: none !important;
            position: relative !important;
            background-color: #FFFFFF !important;
          }
          
          .et_pb_with_border {
            border: 2px solid #FFFFFF !important;
          }
          
          .et_pb_social_icon a:before {
            font-family: ETmodules !important;
            font-size: 16px !important;
            color: #2A3A8C !important;
          }
          
          .et-social-facebook a.icon:before {
            content: "\\e093" !important;
          }
          
          .et-social-twitter a.icon:before {
            content: "\\e094" !important;
          }
          
          .et-social-youtube a.icon:before {
            content: "\\e0a6" !important;
          }
          
          .et_pb_social_media_follow_network_name {
            display: none !important;
          }
          
          /* Copyright text styles */
          .et_pb_text_0_tb_footer,
          .et_pb_text_0_tb_footer .et_pb_text_inner {
            color: #ffffff !important;
          }
          
          .et_pb_column_3_tb_footer .et_pb_text_inner {
            text-align: right !important;
          }
          
          .et_pb_text_align_right {
            text-align: right !important;
          }
          
          .et_pb_bg_layout_dark {
            color: #ffffff !important;
          }
          
          /* Mobile responsiveness */
          @media (max-width: 980px) {
            .et_pb_row_0_tb_footer {
              width: 90% !important;
            }
            
            .et_pb_column_1_4 {
              width: 48% !important;
              margin-right: 4% !important;
            }
            
            .et_pb_column_1_4:nth-child(2n) {
              margin-right: 0 !important;
            }
          }
          
          @media (max-width: 767px) {
            .et_pb_column_1_4 {
              width: 100% !important;
              margin-right: 0 !important;
              margin-bottom: 20px !important;
            }
            
            .et_pb_row_0_tb_footer {
              flex-direction: column !important;
            }
          }
          
          /* Remove extra whitespace */
          body > footer.et-l.et-l--footer {
            margin-bottom: 0 !important;
          }
        `}</style>
      </Head>

      <footer className="et-l et-l--footer">
        <div className="et_builder_inner_content et_pb_gutters3">
          <div className="et_pb_section et_pb_section_0_tb_footer et_pb_with_background et_section_regular">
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
                            className={`menu-item menu-item-type-post_type menu-item-object-page ${item.submenu ? 'menu-item-has-children' : ''
                              }`}
                          >
                            <Link href={item.href} itemProp="url">
                              <span itemProp="name">{item.label}</span>
                            </Link>
                            {item.submenu && (
                              <ul className="sub-menu">
                                {item.submenu.map((subItem, subIndex) => (
                                  <li key={subIndex} className="menu-item menu-item-type-post_type menu-item-object-page">
                                    <Link href={subItem.href} itemProp="url">
                                      <span itemProp="name">{subItem.label}</span>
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
                    <Image
                      loading="lazy"
                      decoding="async"
                      width="480"
                      height="83"
                      src="/wp-content/uploads/2025/04/LogoKisstech-03.png"
                      alt="Kisstech Logo"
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
                <div className="et_pb_module et_pb_text et_pb_text_0_tb_footer et_pb_text_align_right et_pb_bg_layout_dark">
                  <div className="et_pb_text_inner">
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
