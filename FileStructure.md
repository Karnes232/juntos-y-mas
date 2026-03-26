juntos-y-mas-website/
├── messages/
│   ├── en.json
│   └── es.json
├── public/
│   ├── images/
│   ├── logos/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── (root)/
│   │   │   ├── layout.tsx
│   │   │   └── [locale]/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       ├── about/page.tsx
│   │   │       ├── episodes/
│   │   │       │   ├── page.tsx
│   │   │       │   └── [slug]/page.tsx
│   │   │       ├── blog/
│   │   │       │   ├── page.tsx
│   │   │       │   └── [slug]/page.tsx
│   │   │       ├── guests/
│   │   │       │   ├── page.tsx
│   │   │       │   └── [slug]/page.tsx
│   │   │       ├── be-a-guest/page.tsx
│   │   │       ├── sponsors/page.tsx
│   │   │       ├── contact/page.tsx
│   │   │       ├── privacy-policy/page.tsx
│   │   │       └── terms-of-service/page.tsx
│   │   └── studio/
│   │       └── [[...tool]]/
│   │           ├── layout.tsx
│   │           └── page.tsx
│   ├── components/
│   │   ├── AboutPage/
│   │   ├── BeAGuestPage/
│   │   ├── BlogPage/
│   │   ├── BlockContent/
│   │   ├── ContactPage/
│   │   ├── EpisodesPage/
│   │   ├── GuestsPage/
│   │   ├── HomePage/
│   │   ├── IndividualBlogPostPage/
│   │   ├── IndividualEpisodePage/
│   │   ├── IndividualGuestPage/
│   │   ├── LanguageSwitcher/
│   │   ├── Layout/
│   │   ├── SponsorsPage/
│   │   └── ui/
│   ├── i18n/
│   │   ├── routing.ts
│   │   ├── request.ts
│   │   ├── navigation.ts
│   │   └── hreflang.ts
│   ├── lib/
│   │   ├── metadata/
│   │   ├── schema/
│   │   └── utils/
│   ├── sanity/
│   │   ├── env.ts
│   │   ├── structure.ts
│   │   ├── lib/
│   │   ├── schemaTypes/
│   │   │   ├── AboutPage/
│   │   │   ├── BlogPage/
│   │   │   ├── ContactPage/
│   │   │   ├── EpisodesPage/
│   │   │   ├── GeneralLayout/
│   │   │   ├── GuestsPage/
│   │   │   ├── HomePage/
│   │   │   ├── LegalDocuments/
│   │   │   ├── Localized/
│   │   │   ├── SEO/
│   │   │   └── SponsorsPage/
│   │   └── queries/
│   │       ├── AboutPage/
│   │       ├── BlogPage/
│   │       ├── ContactPage/
│   │       ├── EpisodesPage/
│   │       ├── GeneralLayout/
│   │       ├── GuestsPage/
│   │       ├── HomePage/
│   │       ├── LegalDocuments/
│   │       ├── SEO/
│   │       └── SponsorsPage/
│   └── proxy.ts
├── next.config.ts
├── package.json
├── sanity.cli.ts
├── sanity.config.ts
├── tailwind.config.ts
└── tsconfig.json