import Head from "next/head";
import React from "react";

const Header: React.FC = () => (
  <>
    <Head>
      <link rel="stylesheet" href="/wp-includes/css/dashicons.min.css?ver=6.7.2" />
      <link rel="stylesheet" href="/wp-content/themes/Divi/includes/builder/feature/dynamic-assets/assets/css/magnific_popup.css?ver=3.3.5" />
      <link rel="stylesheet" href="/wp-content/plugins/supreme-modules-for-divi/public/css/animate.css?ver=2.5.62" />
      <link rel="stylesheet" href="/wp-content/plugins/monarch/css/style.css?ver=1.4.14" />
      <link rel="stylesheet" href="/wp-content/et-cache/98/et-divi-dynamic-tb-78-tb-83-98.css?ver=1750464741" />
      <link rel="stylesheet" href="/wp-content/plugins/supreme-modules-for-divi/styles/style.min.css?ver=2.5.62" />
      <link rel="stylesheet" href="/wp-content/themes/Divi/includes/builder/feature/dynamic-assets/assets/css/magnific_popup.css?ver=4.27.4" />
      <link rel="stylesheet" href="/wp-content/plugins/squad-modules-for-divi/build/divi-builder-4/styles/builder-style.css?ver=3.3.5" />
    </Head>
    <div
      dangerouslySetInnerHTML={{
        __html: `
<header class="et-l et-l--header">
  <div class="et_builder_inner_content et_pb_gutters3">
    <div class="et_pb_section et_pb_section_0_tb_header et_pb_fullwidth_section et_section_regular et_pb_section--with-menu">
      <div class="et_pb_module et_pb_fullwidth_menu et_pb_fullwidth_menu_0_tb_header et_pb_bg_layout_light  et_pb_text_align_left et_dropdown_animation_fade et_pb_fullwidth_menu--with-logo et_pb_fullwidth_menu--style-left_aligned">
        <div class="et_pb_row clearfix">
          <div class="et_pb_menu__logo-wrap">
            <div class="et_pb_menu__logo">
              <img decoding="async" width="480" height="83" src="/wp-content/uploads/2025/04/LogoKisstech-03.png" alt="" srcset="/wp-content/uploads/2025/04/LogoKisstech-03.png 480w, /wp-content/uploads/2025/04/LogoKisstech-03-300x52.png 300w" sizes="(max-width: 480px) 100vw, 480px" class="wp-image-14" />
            </div>
          </div>
          <div class="et_pb_menu__wrap">
            <div class="et_pb_menu__menu">
              <nav class="et-menu-nav fullwidth-menu-nav"><ul id="menu-main" class="et-menu fullwidth-menu nav">
                <li class="et_pb_menu_page_id-home menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-98 current_page_item menu-item-375"><a href="/" aria-current="page">Home</a></li>
                <li class="et_pb_menu_page_id-213 menu-item menu-item-type-post_type menu-item-object-page menu-item-372"><a href="/about/">About</a></li>
                <li class="et_pb_menu_page_id-374 menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-374">
                  <a href="#">Services</a>
                  <ul class="sub-menu">
                    <li class="et_pb_menu_page_id-328 menu-item menu-item-type-post_type menu-item-object-page menu-item-369"><a href="/domainmail/">DomainMail</a></li>
                    <li class="et_pb_menu_page_id-273 menu-item menu-item-type-post_type menu-item-object-page menu-item-371"><a href="/ringsuite/">RingSuite</a></li>
                    <li class="et_pb_menu_page_id-356 menu-item menu-item-type-post_type menu-item-object-page menu-item-368"><a href="/contentpilot/">ContentPilot</a></li>
                    <li class="et_pb_menu_page_id-302 menu-item menu-item-type-post_type menu-item-object-page menu-item-370"><a href="/paywise/">PayWise</a></li>
                  </ul>
                </li>
                <li class="et_pb_menu_page_id-11 menu-item menu-item-type-post_type menu-item-object-page menu-item-373"><a href="/lp/">Club Membership LP</a></li>
              </ul></nav>
            </div>
            <div class="et_mobile_nav_menu">
              <div class="mobile_nav closed">
                <span class="mobile_menu_bar"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>`
      }}
    />
  </>
);

export default Header;
