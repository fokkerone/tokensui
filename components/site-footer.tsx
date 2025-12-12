import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/assets/svg/logo';
import TextPressure from '@/registry/default/ui/dynamic-font';
// export function SiteFooter() {
//   const pathname = usePathname();

//   const handleLinkClick = (linkName: string) => {
//     trackEvent({
//       name: `site_footer_${linkName}_link_click`,
//       properties: {
//         category: 'navigation',
//         label: `Footer ${linkName} Click`,
//         destination: linkName === 'keenthemes' ? 'https://keenthemes.com' : '/privacy-policy',
//       },
//     });
//   };

//   return (
//     <footer className="border-t border-border py-5 md:py-0">
//       <div
//         className={cn(
//           'flex flex-col items-center justify-between gap-4 md:h-16 py-4 md:flex-row',
//           pathname.includes('blocks') ? 'container-fluid' : 'container',
//         )}
//       >
//         <div className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
//           &copy;
//           {new Date().getFullYear()} Token UI. All rights reserved.
//         </div>

//         <div className="flex items-center gap-2.5 text-balance text-sm leading-loose">
//           <div className="inline-flex gap-1 items-center">
//             <span className="text-muted-foreground">A project by</span>{' '}
//             <Link
//               className="font-medium text-foreground hover:underline hover:underline-offset-2"
//               href="/"
//               target="_blank"
//               onClick={() => handleLinkClick('keenthemes')}
//             >
//               Fokker Chartier
//             </Link>
//           </div>
//           <Separator orientation="vertical" className="h-4" />
//           <Link
//             className="font-medium text-foreground hover:underline hover:underline-offset-2"
//             href="#"
//             target="_blank"
//             onClick={() => handleLinkClick('hireus')}
//           >
//             Hire Me
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// }

//import { Logo, LogoImage, LogoText } from '@/';
import { Separator } from '@/registry/default/ui/separator';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

interface Footer2Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
}

const SiteFooter = ({
  logo = {
    src: 'https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg',
    alt: 'blocks for shadcn/ui',
    title: 'Shadcnblocks.com',
    url: 'https://www.shadcnblocks.com',
  },
  tagline = 'Components made easy.',
  menuItems = [
    {
      title: 'Components',
      links: [
        { text: 'Overview', url: '#' },
        { text: 'Pricing', url: '#' },
        { text: 'Marketplace', url: '#' },
        { text: 'Features', url: '#' },
        { text: 'Integrations', url: '#' },
        { text: 'Pricing', url: '#' },
      ],
    },
    {
      title: 'Blocks',
      links: [
        { text: 'Charts', url: '#' },
        { text: 'Team', url: '#' },
        { text: 'Blog', url: '#' },
        { text: 'Careers', url: '#' },
        { text: 'Contact', url: '#' },
        { text: 'Privacy', url: '#' },
      ],
    },
    {
      title: 'Examples',
      links: [
        { text: 'Help', url: '#' },
        { text: 'Sales', url: '#' },
        { text: 'Advertise', url: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { text: 'Twitter', url: '#' },
        { text: 'Instagram', url: '#' },
        { text: 'LinkedIn', url: '#' },
      ],
    },

    {
      title: 'Docs',
      links: [
        { text: 'Twitter', url: '#' },
        { text: 'Instagram', url: '#' },
        { text: 'LinkedIn', url: '#' },
      ],
    },
  ],
  copyright = '© 2025 TOUI.dev. All rights reserved.',
  bottomLinks = [
    { text: 'Terms and Conditions', url: '#' },
    { text: 'Privacy Policy', url: '#' },
  ],
}: Footer2Props) => {
  return (
    <section className="py-32">
      <div className="container">
        <footer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 lg:mb-0">
              <div className="flex items-center gap-2 lg:justify-start">
                <Logo className="h-10 dark:invert" />
                <span>
                  <TextPressure
                    text="Token UI"
                    flex={true}
                    alpha={false}
                    stroke={false}
                    width={false}
                    weight={true}
                    italic={true}
                    textColor="#000000"
                    strokeColor="#ff0000"
                    minFontSize={18}
                  />
                </span>
              </div>
              <p className="mt-4 font-medium font-serif">{tagline}</p>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-4">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx} className="hover:text-primary font-medium">
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-muted-foreground mt-24 flex flex-col justify-between gap-4 border-t pt-8 text-sm font-medium md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="hover:text-primary underline">
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { SiteFooter };
