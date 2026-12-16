/* Bespoke channel brand vectors — duotone tiles in the house iso system (64 viewBox, rounded joins).
   Shapes evoke each channel without copying its logo: parcel+smile (Amazon), bag-F (Flipkart),
   ribbon-M (Meesho), bold W (WooCommerce), striped awning (own storefront). Brand hexes live here only. */
export type ChannelId = 'amazon' | 'flipkart' | 'meesho' | 'woocommerce' | 'storefront';

export function channelIdFor(name: string): ChannelId {
  if (name === 'Amazon') return 'amazon';
  if (name === 'Flipkart') return 'flipkart';
  if (name === 'Meesho') return 'meesho';
  if (name.startsWith('Woo')) return 'woocommerce';
  return 'storefront';
}

export function ChannelArt({ id, size = 42 }: { id: ChannelId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      {id === 'amazon' && (
        <>
          <rect x="2" y="2" width="60" height="60" rx="15" fill="#232F3E" />
          <polygon points="32,17 47,25 32,33 17,25" fill="#FFC46B" stroke="#131921" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M17 25v18c0 3 6.7 5 15 5s15-2 15-5V25" fill="#F5A524" stroke="#131921" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M32 33v15" stroke="#131921" strokeWidth="1.5" opacity=".45" />
          <path d="M18 49c8 7 20 7 28-4" stroke="#FF9900" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="48,40 41.5,41 45.5,47.5" fill="#FF9900" />
        </>
      )}
      {id === 'flipkart' && (
        <>
          <rect x="2" y="2" width="60" height="60" rx="15" fill="#2874F0" />
          <path d="M25 27v-4a7 7 0 0 1 14 0v4" stroke="#FFE500" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 27h28l-2.5 24h-23L18 27Z" fill="#fff" stroke="#0B2A5B" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M28 45V32h11M28 38h8" stroke="#2874F0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'meesho' && (
        <>
          <rect x="2" y="2" width="60" height="60" rx="15" fill="#F43397" />
          <path d="M16 44V24l16 13 16-13v20" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 50c8 4.5 20 4.5 28-1" stroke="#FFD1E8" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {id === 'woocommerce' && (
        <>
          <rect x="2" y="2" width="60" height="60" rx="15" fill="#96588A" />
          <path d="M13 21l9 23 10-18 10 18 9-23" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'storefront' && (
        <>
          <rect x="2" y="2" width="60" height="60" rx="15" fill="#0E7C66" />
          <path d="M13 25h38l-3.5-9h-31L13 25Z" fill="#F5A524" stroke="#0B1F3A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M20 25v4M32 25v4M44 25v4" stroke="#0B1F3A" strokeWidth="1.5" opacity=".35" />
          <path d="M15 29h34v17H15z" fill="#fff" stroke="#0B1F3A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M28 46v-9h8v9" fill="#0E7C66" stroke="#0B1F3A" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="20.5" cy="36" r="2" fill="#0E7C66" />
          <circle cx="43.5" cy="36" r="2" fill="#0E7C66" />
        </>
      )}
    </svg>
  );
}
