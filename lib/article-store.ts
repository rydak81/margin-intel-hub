/**
 * Article Persistence Layer — Supabase + In-Memory Cache
 *
 * Stores all AI-classified articles in Supabase for:
 * - Persistence across server restarts
 * - Full-text search across historical articles
 * - Building a growing archive of e-commerce news
 * - Individual article pages with AI insights
 *
 * Falls back to in-memory cache if Supabase is unavailable.
 */

import { createAdminClient } from '@/lib/supabase/admin'
import type { ClassifiedArticle } from '@/lib/ai-classifier'
import { getArticleDeskScore } from '@/lib/source-intelligence'
import { curateArticleFeed } from '@/lib/feed-curation'

// In-memory cache (fast reads, populated from Supabase on startup)
let articlesCache: ClassifiedArticle[] = []
let lastCacheUpdate = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

// Check if Supabase is configured
function isSupabaseConfigured(): boolean {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

/**
 * Save articles to Supabase (upsert — won't duplicate)
 */
export async function saveArticles(articles: ClassifiedArticle[]): Promise<void> {
  if (!isSupabaseConfigured() || articles.length === 0) return

  try {
    const supabase = createAdminClient()

    const rows = articles.map(a => ({
      id: a.id,
      title: a.title,
      summary: a.summary,
      full_content: a.fullContent || null,
      ai_summary: a.aiSummary || null,
      source_name: a.sourceName,
      source_url: a.sourceUrl,
      published_at: a.publishedAt,
      image_url: a.imageUrl || null,
      original_rss_image: a.originalRssImage || null,
      has_real_image: a.hasRealImage || false,
      relevant: a.relevant,
      relevance_score: a.relevanceScore,
      category: a.category,
      // platforms is left off the payload so this upsert cannot replace the insert value.
      is_breaking: a.isBreaking || false,
      audience: a.audience || [],
      impact_level: a.impactLevel || 'medium',
      impact_detail: a.impactDetail || null,
      action_item: a.actionItem || null,
      key_stat: a.keyStat || null,
      rejection_reason: a.rejectionReason || null,
      tier: a.tier,
      source_type: a.sourceType || 'industry',
    }))

    const { error } = await supabase
      .from('articles')
      .upsert(rows, { onConflict: 'id', ignoreDuplicates: false })

    if (error) {
      console.warn('[ArticleStore] Supabase upsert error:', error.message)
    } else {
      console.log(`[ArticleStore] Saved ${rows.length} articles to Supabase`)
    }
  } catch (err) {
    console.warn('[ArticleStore] Failed to save to Supabase:', err)
  }
}

/**
 * Load articles from Supabase (for cache warming or when in-memory cache is cold)
 */
export async function loadArticlesFromDB(options?: {
  limit?: number
  category?: string
  platform?: string
  audience?: string
  impact?: string
  search?: string
  newestFirst?: boolean
}): Promise<ClassifiedArticle[]> {
  if (!isSupabaseConfigured()) return []

  try {
    const supabase = createAdminClient()
    const requestedLimit = options?.limit || 200
    const rawLimit = Math.min(Math.max(requestedLimit * 4, 120), 500)
    let query = supabase
      .from('articles')
      .select('*')
      .eq('relevant', true)
      .gte('relevance_score', 40)
      .order('published_at', { ascending: false })
      .limit(rawLimit)

    if (options?.category) {
      query = query.eq('category', options.category)
    }
    if (options?.platform) {
      query = query.contains('platforms', [options.platform])
    }
    if (options?.audience) {
      query = query.contains('audience', [options.audience])
    }
    if (options?.impact) {
      query = query.eq('impact_level', options.impact)
    }
    if (options?.search) {
      query = query.textSearch('search_vector', options.search, { type: 'websearch' })
    }

    const { data, error } = await query

    if (error) {
      console.warn('[ArticleStore] Supabase load error:', error.message)
      return []
    }

    const articles = (data || [])
      .map(dbRowToArticle)
      .sort((a, b) => options?.newestFirst ? Date.parse(b.publishedAt) - Date.parse(a.publishedAt) : getArticleDeskScore(b) - getArticleDeskScore(a))

    return curateArticleFeed(articles, {
      limit: requestedLimit,
      maxPerTopic: options?.search ? 3 : 1,
      preserveOrder: options?.newestFirst,
    })
  } catch (err) {
    console.warn('[ArticleStore] Failed to load from Supabase:', err)
    return []
  }
}

/**
 * Get a single article by ID (for article detail page)
 */
export async function getArticleById(id: string): Promise<ClassifiedArticle | null> {
  // Check in-memory cache first
  const cached = articlesCache.find(a => a.id === id)
  if (cached) return cached

  if (!isSupabaseConfigured()) return null

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !data) return null
    return dbRowToArticle(data)
  } catch {
    return null
  }
}

/**
 * Search articles using PostgreSQL full-text search
 */
export async function searchArticles(query: string, limit = 20): Promise<ClassifiedArticle[]> {
  if (!isSupabaseConfigured()) {
    // Fall back to in-memory search
    const q = query.toLowerCase()
    return curateArticleFeed(
      articlesCache
      .filter(a =>
        a.title.toLowerCase().includes(q) ||
        (a.aiSummary || '').toLowerCase().includes(q) ||
        (a.summary || '').toLowerCase().includes(q)
      )
      .slice(0, limit * 4),
      { limit, maxPerTopic: 3 }
    )
  }

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('relevant', true)
      .textSearch('search_vector', query, { type: 'websearch' })
      .order('relevance_score', { ascending: false })
      .limit(limit)

    if (error) {
      console.warn('[ArticleStore] Search error:', error.message)
      return []
    }

    return curateArticleFeed((data || []).map(dbRowToArticle), {
      limit,
      maxPerTopic: 3,
    })
  } catch {
    return []
  }
}

/**
 * Get related articles (same category, excluding current)
 */
export async function getRelatedArticles(articleId: string, category: string, limit = 4): Promise<ClassifiedArticle[]> {
  // Try in-memory first
  const fromCache = articlesCache
    .filter(a => a.id !== articleId && a.category === category)
  const curatedFromCache = curateArticleFeed(fromCache, {
    limit,
    maxPerTopic: 1,
  })

  if (curatedFromCache.length >= limit) return curatedFromCache

  if (!isSupabaseConfigured()) return curatedFromCache

  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('category', category)
      .eq('relevant', true)
      .neq('id', articleId)
      .order('published_at', { ascending: false })
      .limit(limit)

    if (error || !data) return curatedFromCache
    return curateArticleFeed(data.map(dbRowToArticle), {
      limit,
      maxPerTopic: 1,
    })
  } catch {
    return curatedFromCache
  }
}

// ============================================================================
// IN-MEMORY CACHE MANAGEMENT
// ============================================================================

export function getArticlesCache(): ClassifiedArticle[] {
  return articlesCache
}

export function setArticlesCache(articles: ClassifiedArticle[]): void {
  articlesCache = articles
  lastCacheUpdate = Date.now()
}

export function isCacheValid(): boolean {
  return articlesCache.length > 0 && (Date.now() - lastCacheUpdate) < CACHE_DURATION
}

export function getLastCacheUpdate(): number {
  return lastCacheUpdate
}

// ============================================================================
// HELPERS
// ============================================================================

/* eslint-disable @typescript-eslint/no-explicit-any */
function dbRowToArticle(row: any): ClassifiedArticle {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary || '',
    fullContent: row.full_content || '',
    aiSummary: row.ai_summary || row.summary || '',
    sourceName: row.source_name,
    sourceUrl: row.source_url,
    publishedAt: row.published_at,
    imageUrl: row.image_url || undefined,
    originalRssImage: row.original_rss_image || undefined,
    hasRealImage: row.has_real_image || false,
    relevant: row.relevant,
    relevanceScore: row.relevance_score,
    category: row.category,
    platforms: row.platforms || [],
    isBreaking: row.is_breaking || false,
    audience: row.audience || [],
    impactLevel: row.impact_level || 'medium',
    impactDetail: row.impact_detail || '',
    actionItem: row.action_item || '',
    keyStat: row.key_stat || null,
    ourTake: row.our_take || '',
    whatThisMeans: row.what_this_means || '',
    keyTakeaways: row.key_takeaways || [],
    relatedContext: row.related_context || '',
    bottomLine: row.bottom_line || '',
    rejectionReason: row.rejection_reason || null,
    tier: row.tier || 3,
    sourceType: row.source_type || 'industry',
    updatedAt: typeof row.updated_at === 'string' && row.updated_at ? row.updated_at : null,
  }
}
