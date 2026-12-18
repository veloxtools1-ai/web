import React, { ComponentPropsWithoutRef, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string;
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Whether to pause the animation on hover
   * @default false
   */
  pauseOnHover?: boolean;
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode;
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean;
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number;
  /**
   * If true, automatically repeats children enough to fill the visible area
   */
  autoFill?: boolean;
  /**
   * ARIA label for accessibility
   */
  ariaLabel?: string;
  /**
   * ARIA live region politeness
   */
  ariaLive?: 'off' | 'polite' | 'assertive';
  /**
   * ARIA role
   */
  ariaRole?: string;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ariaLabel,
  ariaLive = 'off',
  ariaRole = 'marquee',
  ...props
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <div
      {...props}
      ref={marqueeRef}
      data-slot="marquee"
      className={cn(
        'group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]',
        {
          'flex-row': !vertical,
          'flex-col': vertical,
        },
        className,
      )}
      aria-label={ariaLabel}
      aria-live={ariaLive}
      role={ariaRole}
      tabIndex={0}
    >
      {React.useMemo(
        () => (
          <>
            {Array.from({ length: repeat }, (_, i) => (
              <div
                key={i}
                className={cn(
                  !vertical ? 'flex-row [gap:var(--gap)]' : 'flex-col [gap:var(--gap)]',
                  'flex shrink-0 justify-around',
                  !vertical && 'animate-marquee flex-row',
                  vertical && 'animate-marquee-vertical flex-col',
                  pauseOnHover && 'group-hover:[animation-play-state:paused]',
                  reverse && '[animation-direction:reverse]',
                )}
              >
                {children}
              </div>
            ))}
          </>
        ),
        [repeat, children, vertical, pauseOnHover, reverse],
      )}
    </div>
  );
}

// Verified VELOX Customer Reviews
export const VELOX_TESTIMONIALS = [
  {
    name: 'Zain Abbas',
    username: '@zain.abbas',
    body: 'The black hoodie is super thick and warm. Best quality I have bought all year!',
    img: 'https://cdn.21st.dev/assets/mirror/55/55cf6231499bcdc496f15ff1d28d4170ac9b99e9279495caa44fca70886d8b2e.jpg',
    country: '🇵🇰 Lahore',
  },
  {
    name: 'Ayesha Khan',
    username: '@ayeshak',
    body: 'Ordered the Bone oversized tee on WhatsApp and got it in 2 days. Fits like a dream!',
    img: 'https://cdn.21st.dev/assets/mirror/f0/f07b84f12ef125cbb837a7bd64da401992f5f62bd55fee10d01cd3dcc8abae80.jpg',
    country: '🇵🇰 Karachi',
  },
  {
    name: 'Hamza Tariq',
    username: '@hamzat',
    body: 'Washed my hoodie three times already and zero shrinking or fading. Worth every rupee.',
    img: 'https://cdn.21st.dev/assets/mirror/7c/7c0d2aa99715b15c218385f5679347782843c02f939d8eee6f9cb1cad6ba6ed0.jpg',
    country: '🇵🇰 Islamabad',
  },
  {
    name: 'Sara Malik',
    username: '@saramalik',
    body: 'So soft on the inside! The packaging felt like opening a luxury gift box.',
    img: 'https://cdn.21st.dev/assets/mirror/f8/f8f2ddc445b6b2318430260bdebb665c9415865827230565aa42f57c9c794baf.jpg',
    country: '🇬🇧 London',
  },
  {
    name: 'Bilal Ahmed',
    username: '@bilal.a',
    body: 'Finally a brand whose t-shirts are actually thick and hold their shape all day.',
    img: 'https://cdn.21st.dev/assets/mirror/ae/ae1d49872fdd6f8d9aa933f6ca8bce8cb1ba7e87dfb9d2926661184cb7bfe26d.jpg',
    country: '🇦🇪 Dubai',
  },
  {
    name: 'Minaal Raza',
    username: '@minaalr',
    body: 'Needed a size exchange from M to L and the team handled it in 24 hours!',
    img: 'https://cdn.21st.dev/assets/mirror/9a/9aac54d62e727561f6958213b8a3649230a3bba61ba5ddf63c69d3c6e4aecb0a.jpg',
    country: '🇵🇰 Rawalpindi',
  },
  {
    name: 'Omar Farooq',
    username: '@omarf',
    body: 'Bought two hoodies and a graphic tee. Everyone keeps asking where I got them.',
    img: 'https://cdn.21st.dev/assets/mirror/e5/e55f3cdab57eb4084f7006cfe9f7f047e638e1b257a53498aaed14b83087152a.jpg',
    country: '🇺🇸 New York',
  },
  {
    name: 'Hira Sheikh',
    username: '@hiras',
    body: 'Super easy ordering and the fabric feels so rich and comfortable.',
    img: 'https://cdn.21st.dev/assets/mirror/03/03410c155320ba33ecb8d798807c6c9610f33b2b2acdd4ed961a68185806df79.jpg',
    country: '🇨🇦 Toronto',
  },
  {
    name: 'Daniyal Shah',
    username: '@daniyal',
    body: '10/10 stitching and fit. Definitely ordering the new winter colors next!',
    img: 'https://cdn.21st.dev/assets/mirror/b5/b58616f0d669595c9a42d60a0b9803364c9859f1c3db93a5e3dc408b603e03e8.jpg',
    country: '🇵🇰 Multan',
  },
];

function TestimonialCard({ img, name, username, body, country }: (typeof VELOX_TESTIMONIALS)[number]) {
  return (
    <Card className="w-52 sm:w-60 rounded-2xl border-black/[0.08] bg-white shadow-sm">
      <CardContent className="p-4 pt-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-9 border border-black/10">
            <AvatarImage src={img} alt={name} />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <figcaption className="text-xs sm:text-sm font-semibold text-foreground flex items-center gap-1.5">
              {name} <span className="text-[11px] font-normal text-muted-foreground">{country}</span>
            </figcaption>
            <p className="text-[11px] font-medium text-muted-foreground">{username}</p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-0.5 text-[11px] text-neutral-900" aria-label="5 out of 5 stars">
          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
          <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">Verified Buyer</span>
        </div>
        <blockquote className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-700">{body}</blockquote>
      </CardContent>
    </Card>
  );
}

export function VeloxTestimonialsSection() {
  return (
    <section
      aria-label="Customer Reviews"
      className="relative w-full overflow-hidden border-t border-black/[0.07] bg-[#F6F5F2] py-12 sm:py-16 md:py-20 text-[#0A0A0A]"
    >
      <div className="velox-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Customer Trust Summary */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-700 shadow-xs">
              ★ 4.9 / 5 Average Rating
            </span>
            <h2
              className="mt-4 text-3xl sm:text-4xl md:text-[2.65rem] font-semibold tracking-tight leading-[1.08] text-[#0A0A0A]"
              style={{ fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)" }}
            >
              Loved by Thousands of Customers Everywhere.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutral-600 max-w-md">
              Real reviews from people wearing our hoodies, t-shirts, and everyday sets. Every order comes with fast delivery and our 7-day easy exchange guarantee.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-md">
              <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center shadow-2xs">
                <div className="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">4.9★</div>
                <div className="text-[11px] font-medium text-neutral-500 mt-0.5">Customer Rating</div>
              </div>
              <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center shadow-2xs">
                <div className="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">12k+</div>
                <div className="text-[11px] font-medium text-neutral-500 mt-0.5">Happy Orders</div>
              </div>
              <div className="rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center shadow-2xs">
                <div className="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">7 Days</div>
                <div className="text-[11px] font-medium text-neutral-500 mt-0.5">Easy Exchange</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Perspective Vertical Marquee Wall */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <div className="border border-black/[0.08] bg-[#EFECE6]/70 rounded-3xl relative flex h-80 sm:h-96 w-full max-w-[800px] flex-row items-center justify-center overflow-hidden gap-1.5 [perspective:300px] shadow-inner">
              <div
                className="flex flex-row items-center gap-3 sm:gap-4"
                style={{
                  transform:
                    'translateX(-50px) translateY(0px) translateZ(-80px) rotateX(18deg) rotateY(-10deg) rotateZ(16deg)',
                }}
              >
                {/* Vertical Marquee (downwards) */}
                <Marquee vertical pauseOnHover repeat={3} className="[--duration:38s]">
                  {VELOX_TESTIMONIALS.slice(0, 5).map((review) => (
                    <TestimonialCard key={review.username} {...review} />
                  ))}
                </Marquee>
                {/* Vertical Marquee (upwards) */}
                <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:42s]">
                  {VELOX_TESTIMONIALS.slice(4, 9).map((review) => (
                    <TestimonialCard key={review.username} {...review} />
                  ))}
                </Marquee>
                {/* Vertical Marquee (downwards) */}
                <Marquee vertical pauseOnHover repeat={3} className="[--duration:36s]">
                  {VELOX_TESTIMONIALS.slice(2, 7).map((review) => (
                    <TestimonialCard key={review.username} {...review} />
                  ))}
                </Marquee>
                {/* Vertical Marquee (upwards) */}
                <Marquee vertical pauseOnHover reverse repeat={3} className="[--duration:44s] hidden sm:flex">
                  {VELOX_TESTIMONIALS.slice(0, 6).map((review) => (
                    <TestimonialCard key={review.username} {...review} />
                  ))}
                </Marquee>
              </div>

              {/* Soft Edge Gradient Overlays */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-[#F6F5F2] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#F6F5F2] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#F6F5F2] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#F6F5F2] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VeloxTestimonialsSection;
