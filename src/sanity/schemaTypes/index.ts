import { type SchemaTypeDefinition } from "sanity";

import { seoType, socialLinkType } from "./SEO";
import { siteSettingsType } from "./GeneralLayout";
import { episodeType } from "./EpisodesPage";
import { blogPostType } from "./BlogPage";
import { guestType } from "./GuestsPage";
import { homePageType } from "./HomePage";
import { aboutPageType } from "./AboutPage";
import { contactPageType } from "./ContactPage";
import { sponsorsPageType } from "./SponsorsPage";
import { privacyPolicyType, termsOfServiceType } from "./LegalDocuments";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Object types
    seoType,
    socialLinkType,

    // Content documents
    episodeType,
    blogPostType,
    guestType,

    // Singleton pages
    homePageType,
    aboutPageType,
    contactPageType,
    sponsorsPageType,
    privacyPolicyType,
    termsOfServiceType,

    // Global
    siteSettingsType,
  ],
};
