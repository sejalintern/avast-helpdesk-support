
export interface NavLinkItem {
  name: string;
  path: string;
}

export interface SocialLinks {
  facebook: string;
  twitter: string;
  linkedin: string;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
}

export interface SiteSettings {
  companyName: string;
  phoneNumber: string;
  phoneNumberDigits: string;
  disclosureText: string;
  socialLinks: SocialLinks;
  theme: ThemeSettings;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  author: string;
  text: string;
}

export interface PageContent {
  heroTitle?: string;
  heroSubtitle?: string;
  overviewTitle?: string;
  overviewText?: string;
  outageSectionTitle?: string;
  outageSectionText?: string;
  faq?: FAQItem[];
  testimonials?: TestimonialItem[];
  mainContent?: string; // For About, Services, Contact
}

export interface SEOData {
  title: string;
  metaDescription: string;
  keywords?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  seo?: SEOData;
}

export interface SiteData {
  settings: SiteSettings;
  pageContent: Record<string, PageContent>;
  blogPosts: BlogPost[];
  seoData: Record<string, SEOData>;
}

export type PageName = 'home' | 'about' | 'services' | 'contact' | 'blog' | 'defaultBlogPost';

export interface GeminiContentPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string; // Base64 encoded string
  };
}

// Assuming the structure for Gemini API calls, though not directly used in the current app features.
export interface GeminiGenerateContentRequest {
  model: string;
  contents: GeminiContentPart | { parts: GeminiContentPart[] };
  config?: {
    systemInstruction?: string;
    topK?: number;
    topP?: number;
    temperature?: number;
    responseMimeType?: string;
    seed?: number;
    maxOutputTokens?: number;
    thinkingConfig?: { thinkingBudget: number };
    responseSchema?: any; // Define more strictly if used.
    tools?: any[]; // Define more strictly if used.
  };
}

export interface GeminiGenerateContentResponse {
  text?: string;
  candidates?: Array<{
    content?: {
      parts?: GeminiContentPart[];
    };
    groundingMetadata?: {
      groundingChunks?: Array<{
        web?: {
          uri?: string;
          title?: string;
        };
        maps?: {
          uri?: string;
          title?: string;
          placeAnswerSources?: Array<{
            reviewSnippets?: Array<{
              reviewUri?: string;
              author?: string;
              rating?: number;
              text?: string;
            }>;
          }>;
        };
      }>;
    };
  }>;
}

export interface GeminiChatTurn {
  role: 'user' | 'model';
  parts: GeminiContentPart[];
}

export interface GeminiChatSession {
  history: GeminiChatTurn[];
  sendMessage: (message: string) => Promise<GeminiGenerateContentResponse>;
  sendMessageStream: (message: string) => AsyncIterable<GeminiGenerateContentResponse>;
}
