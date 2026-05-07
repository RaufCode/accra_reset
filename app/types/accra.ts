export interface NavItem {
  label: string
  to: string
}

export interface CtaLink {
  label: string
  to: string
  tone?: 'primary' | 'secondary'
}

export interface HeroContent {
  eyebrow?: string
  title: string
  subtitle: string
  image: string
  primaryCta?: CtaLink
  secondaryCta?: CtaLink
}

export interface DiagnosisItem {
  icon: string
  title: string
  summary: string
}

export interface QuoteBlock {
  quote: string
  attribution: string
}

export interface AgendaItem {
  icon: string
  title: string
  summary: string
  to: string
}

export interface PersonCard {
  name: string
  role: string
  image?: string
}

export interface JourneyNode {
  date: string
  location: string
  title: string
  summary: string
  significance?: string
  participants?: string
  documents?: string[]
  image?: string
}

export interface LongFormSection {
  label?: string
  title: string
  body: string[]
}

export interface SphereItem {
  name: string
  anchor: string
  champion: string
  summary: string[]
}

export interface EnablerItem {
  icon: string
  title: string
  summary: string
  to: string
}

export interface GovernanceBody {
  title: string
  definition: string[]
  members?: string[]
}

export interface FooterDocumentLink {
  label: string
  to?: string
}
