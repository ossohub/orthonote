"use client";

import { useState, useEffect, type ElementType, type ReactNode } from "react";
import Link from "next/link";
import { Plus, Flame, Star, Users, Stethoscope, BookOpen, MessageCircle, HelpCircle, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/PostCard";
import { UserLevelBadge } from "@/components/UserLevelBadge";
import { XPProgressBar } from "@/components/XPProgressBar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ContentAccordion, PageHeader, PageShell } from "@/components/layout";
import { createClient } from "@/lib/supabase/client";
import { SOCIAL_LINKS } from "@/lib/navigation";
import { getInitials, cn } from "@/lib/utils";
import type { Post, Profile, PostType } from "@/lib/types";

type FilterType = "all" | PostType;
type SortType = "recent" | "popular" | "featured";

const FILTER_BUTTONS: { type: FilterType; label: string; icon: ElementType }[] = [
  { type: "all",              label: "Todos",       icon: Flame },
  { type: "clinical_case",   label: "Casos",        icon: Stethoscope },
  { type: "scientific_article", label: "Artigos",   icon: BookOpen },
  { type: "experience",      label: "Experiências", icon: MessageCircle },
  { type: "question",        label: "Perguntas",    icon: HelpCircle },
];

const SORT_LABEL: Record<SortType, string> = {
  recent: "Recentes",
  popular: "Populares",
  featured: "Destaques",
};

/** Rótulo do item de menu desta página — o h1 usa exatamente esse texto. */
const FEED_NAV = SOCIAL_LINKS.find((item) => item.href === "/feed")!;

interface FeedClientProps {
  initialPosts: Post[];
  currentUserId: string;
  profile: Profile | null;
}

export function FeedClient({ initialPosts, currentUserId, profile }: FeedClientProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("recent");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  // Realtime: novos posts
  useEffect(() => {
    const channel = supabase
      .channel("feed")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "posts" }, async (payload) => {
        // Buscar post completo com autor
        const { data } = await supabase
          .from("posts")
          .select(`*, author:profiles!posts_user_id_fkey(*)`)
          .eq("id", payload.new.id)
          .single();
        if (data) setPosts((prev) => [{ ...data, is_liked_by_me: false }, ...prev]);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [supabase]);

  async function loadMore() {
    setLoading(true);
    const lastPost = posts[posts.length - 1];
    const { data } = await supabase
      .from("posts")
      .select(`*, author:profiles!posts_user_id_fkey(*)`)
      .order("created_at", { ascending: false })
      .lt("created_at", lastPost.created_at)
      .limit(10);

    const { data: myLikes } = await supabase
      .from("likes").select("post_id").eq("user_id", currentUserId);
    const likedIds = new Set(myLikes?.map((l) => l.post_id) ?? []);

    const newPosts = (data ?? []).map((p) => ({ ...p, is_liked_by_me: likedIds.has(p.id) }));
    setPosts((prev) => [...prev, ...newPosts]);
    setLoading(false);
  }

  // Filtrar e ordenar
  const filtered = posts
    .filter((p) => filter === "all" || p.type === filter)
    .sort((a, b) => {
      if (sort === "popular") return b.likes_count - a.likes_count;
      if (sort === "featured") return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <PageShell width="larga">
      {/* Abaixo de xl a coluna é uma só: a lateral vira cards recolhíveis
          entre a ordenação e os posts. A partir de xl ela fica à direita. */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] xl:gap-6">
        <div className="min-w-0 space-y-4">
          <PageHeader
            title={FEED_NAV.label}
            icon={FEED_NAV.icon}
            tone="green"
            className="mb-0"
          />

          <FilterBar filter={filter} sort={sort} onFilter={setFilter} onSort={setSort} />

          <div className="xl:hidden">
            <MobileRail profile={profile} posts={posts} />
          </div>

          {filtered.length === 0 ? (
            <div className="ossohub-card p-12 text-center">
              <p className="text-[var(--ink-2)]">Nenhum post encontrado.</p>
              <Button className="mt-4" asChild>
                <Link href="/post/new">Seja o primeiro a publicar</Link>
              </Button>
            </div>
          ) : (
            filtered.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={currentUserId} />
            ))
          )}

          {filtered.length >= 20 && (
            <Button variant="outline" className="w-full" onClick={loadMore} disabled={loading}>
              {loading ? "Carregando..." : "Carregar mais"}
            </Button>
          )}
        </div>

        <aside className="sticky top-20 hidden min-w-0 space-y-4 xl:block">
          <DesktopRail profile={profile} posts={posts} />
        </aside>
      </div>
    </PageShell>
  );
}

function FilterBar({
  filter,
  sort,
  onFilter,
  onSort,
}: {
  filter: FilterType;
  sort: SortType;
  onFilter: (type: FilterType) => void;
  onSort: (sort: SortType) => void;
}) {
  return (
    <div className="ossohub-card min-w-0 space-y-2.5 p-3">
      {/* Grade simétrica a partir de 420px: "Todos" em cima, 2×2 abaixo */}
      <div className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2">
        {FILTER_BUTTONS.map(({ type, label, icon: Icon }, i) => (
          <button
            key={type}
            type="button"
            onClick={() => onFilter(type)}
            className={cn(
              "flex min-w-0 items-center justify-center gap-1.5 whitespace-normal rounded-lg px-2 py-2 text-center text-xs font-medium transition-colors",
              i === 0 && "min-[420px]:col-span-2",
              filter === type
                ? "bg-primary text-primary-foreground"
                : "text-[var(--ink-2)] hover:bg-white/[0.06] hover:text-white",
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-1 border-t border-[var(--line)] pt-2.5 min-[420px]:grid-cols-3">
        {(["recent", "popular", "featured"] as SortType[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSort(s)}
            className={cn(
              "min-w-0 whitespace-normal rounded-lg px-2 py-1.5 text-center text-xs font-medium transition-colors",
              sort === s
                ? "bg-white/[0.08] text-[var(--ink)]"
                : "text-[var(--ink-2)] hover:bg-white/[0.06]",
            )}
          >
            {SORT_LABEL[s]}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProfileIdentity({ profile }: { profile: Profile }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <Avatar className="h-12 w-12">
        <AvatarImage src={profile.photo_url ?? undefined} />
        <AvatarFallback>{getInitials(profile.full_name)}</AvatarFallback>
      </Avatar>
      <span className="min-w-0 text-left">
        <span className="line-clamp-1 block text-sm font-semibold text-[var(--ink)]">{profile.full_name}</span>
        <UserLevelBadge xp={profile.total_xp} size="sm" showName />
      </span>
    </span>
  );
}

function PublishButton() {
  return (
    <Button className="w-full" size="sm" asChild>
      <Link href="/post/new"><Plus className="h-4 w-4" /> Publicar</Link>
    </Button>
  );
}

function ConnectCopy() {
  return (
    <p className="text-xs text-[var(--ink-2)]">
      Explore perfis e especialidades na aba{" "}
      <Link href="/explore" className="font-medium text-ossohub-green hover:underline">Explorar</Link>.
    </p>
  );
}

function FeaturedList({ posts }: { posts: Post[] }) {
  const featured = posts.filter((p) => p.is_featured).slice(0, 3);
  if (featured.length === 0) {
    return <p className="text-xs text-[var(--ink-2)]">Nenhum destaque ainda.</p>;
  }
  return (
    <>
      {featured.map((p) => (
        <Link
          key={p.id}
          href={`/post/${p.id}`}
          className="block border-b border-[var(--line)] py-2 text-xs text-[var(--ink-2)] line-clamp-2 transition-colors last:border-0 hover:text-[var(--ink)]"
        >
          ⭐ {p.title}
        </Link>
      ))}
    </>
  );
}

function RailLabel({ icon: Icon, iconClassName, children }: { icon: LucideIcon; iconClassName: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      <Icon className={cn("h-4 w-4 shrink-0", iconClassName)} />
      {children}
    </span>
  );
}

function MobileRail({ profile, posts }: { profile: Profile | null; posts: Post[] }) {
  const items = [
    ...(profile
      ? [{
          id: "perfil",
          title: <ProfileIdentity profile={profile} />,
          children: (
            <div className="space-y-4">
              <XPProgressBar xp={profile.total_xp} />
              <PublishButton />
            </div>
          ),
        }]
      : []),
    {
      id: "conecte",
      title: <RailLabel icon={Users} iconClassName="text-ossohub-green">Conecte-se</RailLabel>,
      children: <ConnectCopy />,
    },
    {
      id: "destaque",
      title: <RailLabel icon={Star} iconClassName="text-amber-400">Em Destaque</RailLabel>,
      children: <FeaturedList posts={posts} />,
    },
  ];

  return (
    <ContentAccordion
      headingLevel="h2"
      defaultOpenIds={items.map((item) => item.id)}
      items={items}
    />
  );
}

function DesktopRail({ profile, posts }: { profile: Profile | null; posts: Post[] }) {
  return (
    <>
      {profile && (
        <div className="ossohub-card p-5">
          <div className="mb-4">
            <ProfileIdentity profile={profile} />
          </div>
          <XPProgressBar xp={profile.total_xp} />
          <div className="mt-4">
            <PublishButton />
          </div>
        </div>
      )}
      <div className="ossohub-card p-5">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
          <Users className="h-4 w-4 text-ossohub-green" /> Conecte-se
        </h2>
        <ConnectCopy />
        <div className="mt-4 border-t border-[var(--line)] pt-4">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
            <Star className="h-4 w-4 text-amber-400" /> Em Destaque
          </h2>
          <FeaturedList posts={posts} />
        </div>
      </div>
    </>
  );
}
