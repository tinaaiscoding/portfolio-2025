import Link from 'next/link';

import Alistair from '../../../../public/images/icons/alistair.svg';
import SectionSpacing from '../SectionSpacing/SectionSpacing';
import './Footer.css';

export default function Footer() {
  return (
    <footer
      id='contact'
      className='footer_wrap flex flex-col items-start justify-between'
    >
      <SectionSpacing variant='small' />
      <div className='footer_contain u-container flex flex-col'>
        <div className='footer_layout flex flex-1 flex-col items-stretch justify-between'>
          <div className='footer_text_wrap grid auto-cols-fr'>
            <div className='footer_message_wrap flex flex-col items-start justify-between'>
              <div>
                <p className='u-text-style-large'>
                  Aenean ut nisl volutpat, cursus ipsum ut, malesuada nibh.
                  Pellentesque habitant morbi tristique senectus.
                </p>
              </div>
              <div>
                <Link href='#' className='u-text-style-large'>
                  hello@email.com
                </Link>
              </div>
            </div>
            <div className='footer_acknowledgment_text flex flex-row justify-end'>
              <p className='u-text-style-small'>
                Mauris in odio justo. Phasellus egestas libero id iaculis
                scelerisque. Vestibulum ut justo molestie lorem cursus dictum.
                Vivamus mattis velit sagittis tempor consequat. Nam purus ex,
                euismod ut pretium ac, dictum congue sapien. Nullam consectetur
                suscipit nunc. Praesent bibendum vestibulum tempor.
              </p>
            </div>
          </div>
          <div className='footer_nav_wrap'>
            <div className='footer_links_wrap grid auto-cols-fr grid-cols-2'>
              <ul className='footer_links_column flex flex-row items-start'>
                <li className='footer_links_item'>
                  <Link href='/' className='footer_links_link'>
                    Home
                  </Link>
                </li>
                <li className='footer_links_item'>
                  <Link href='/about' className='footer_links_link'>
                    About
                  </Link>
                </li>
                <li className='footer_links_item'>
                  <Link href='/projects' className='footer_links_link'>
                    Projects
                  </Link>
                </li>
              </ul>

              <ul className='footer_links_column footer_links_column flex flex-row items-end justify-end'>
                <li className='footer_links_item'>
                  <a href='/' className='footer_links_link'>
                    LinkedIn
                  </a>
                </li>
                <li className='footer_links_item'>
                  <a href='/' className='footer_links_link's>
                    Github
                  </a>
                </li>
              </ul>
            </div>
            <div className='footer_svg_wrap'>
              <Alistair className='footer_svg' />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
