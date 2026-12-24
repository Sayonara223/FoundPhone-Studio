import { AudioPlayer, useTrack } from "../audio";
import { useSkinState } from "../skinState";
import {
  Bookmark,
  CircleDollarSign,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  ThumbsUp,
  Zap,
  ChevronDown,
  Menu,
  ThumbsDown,
  Home,
  MessageCircle,
  MoreHorizontal,
  Music,
  Play,
  Plus,
  Search,
  Share2,
  Star,
  SkipForward,
  User,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";
import { safeMedia, type Item } from "../schema";
import {
  Avatar,
  Empty,
  groupItems,
  Header,
  Media,
  meta,
  SearchBox,
  Tabs,
  useContent,
  type Props,
} from "./shared";
function TrackPlayer({
  item,
  p,
  onNext,
}: {
  item: Item;
  p: Props;
  onNext: () => void;
}) {
  return (
    <div className="track-player">
      <button onClick={() => p.onItem(item)}>
        <Music size={20} />
        <span>
          {item.title}
          <small>{item.sender}</small>
        </span>
      </button>
      {item.kind === "audio" && safeMedia(item.media) ? (
        <AudioPlayer p={p} item={item} />
      ) : (
        <button onClick={() => p.onItem(item)}>查看</button>
      )}
      <button aria-label="下一首" onClick={onNext}>
        <SkipForward size={19} />
      </button>
    </div>
  );
}
export function SpotifySkin(p: Props) {
  const { tab, setTab, q, setQ, items } = useContent(p, "首页");
  const [playlist, setPlaylist] = useState(""),
    [track, setTrack] = useTrack(p, items);
  const list = playlist
    ? items.filter((i) => (i.folder || "我的音乐") === playlist)
    : items;
  return (
    <div className="catalog-skin spotify-ui">
      <Header p={p} />
      <div className="catalog-scroll">
        <div className="spotify-heading">
          <Avatar name={p.owner ?? "我"} />
          <button
            className={tab === "首页" ? "selected" : ""}
            onClick={() => setTab("首页")}
          >
            音乐
          </button>
          <button
            className={tab === "音乐库" ? "selected" : ""}
            onClick={() => setTab("音乐库")}
          >
            音乐库
          </button>
        </div>
        {tab === "搜索" && <SearchBox value={q} set={setQ} />}
        <h1>{playlist || (tab === "音乐库" ? "音乐库" : "为你收藏")}</h1>
        {!playlist && (
          <div className="spotify-playlists">
            {groupItems(items, "我的音乐").map((g) => (
              <button key={g} onClick={() => setPlaylist(g)}>
                <Music size={29} />
                <strong>{g}</strong>
              </button>
            ))}
          </div>
        )}
        {playlist && (
          <button className="playlist-back" onClick={() => setPlaylist("")}>
            返回全部音乐
          </button>
        )}
        <div className="spotify-tracks">
          {list.map((i, n) => (
            <button
              key={i.id}
              onClick={() => {
                setTrack(i);
              }}
            >
              <span>{n + 1}</span>
              <div>
                <strong>{i.title}</strong>
                <small>
                  {i.sender} · {meta(i, "album")}
                </small>
              </div>
              <small>{meta(i, "duration")}</small>
            </button>
          ))}
        </div>
        <Empty items={list} />
      </div>
      {track && (
        <TrackPlayer
          item={track}
          p={p}
          onNext={() =>
            setTrack(
              items[
                (items.findIndex((i) => i.id === track.id) + 1) % items.length
              ],
            )
          }
        />
      )}
      <Tabs
        tabs={["首页", "搜索", "音乐库"]}
        value={tab}
        set={(t) => {
          setTab(t);
          setPlaylist("");
        }}
        icons={[<Home />, <Search />, <Music />]}
      />
    </div>
  );
}
export function NeteaseSkin(p: Props) {
  const { tab, setTab, q, setQ, items } = useContent(p, "发现");
  const [folder, setFolder] = useState(""),
    [track, setTrack] = useTrack(p, items);
  const list = folder
    ? items.filter((i) => (i.folder || "我的歌单") === folder)
    : items;
  return (
    <div className="catalog-skin netease-ui">
      <Header p={p} />
      <div className="catalog-scroll">
        <SearchBox value={q} set={setQ} />
        {tab === "发现" ? (
          <>
            <div className="netease-feature">
              <Music size={44} />
              <h2>推荐歌单</h2>
            </div>
            <div className="netease-shelves">
              {groupItems(items, "我的歌单").map((g) => (
                <button
                  key={g}
                  onClick={() => {
                    setFolder(g);
                    setTab("我的");
                  }}
                >
                  <Music size={33} />
                  <strong>{g}</strong>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="netease-profile">
              <Avatar name={p.owner ?? "我"} />
              <h2>{p.owner ?? "我的音乐"}</h2>
            </div>
            <h3>{folder || "我的歌单"}</h3>
          </>
        )}
        {list.map((i, n) => (
          <div className="netease-track" key={i.id}>
            <button
              onClick={() => {
                setTrack(i);
              }}
            >
              <span>{n + 1}</span>
              <div>
                <strong>{i.title}</strong>
                <small>
                  {i.sender} · {meta(i, "album")}
                </small>
              </div>
            </button>
            <button
              aria-label={`歌曲详情${i.title}`}
              onClick={() => p.onItem(i)}
            >
              <MessageCircle size={18} />
            </button>
          </div>
        ))}
        <Empty items={list} />
      </div>
      {track && (
        <TrackPlayer
          item={track}
          p={p}
          onNext={() =>
            setTrack(
              items[
                (items.findIndex((i) => i.id === track.id) + 1) % items.length
              ],
            )
          }
        />
      )}
      <Tabs
        tabs={["发现", "我的"]}
        value={tab}
        set={(t) => {
          setTab(t);
          setFolder("");
        }}
        icons={[<Compass />, <Music />]}
      />
    </div>
  );
}
export function YouTubeSkin(p: Props) {
  const { tab, setTab, q, setQ, items } = useContent(p, "首页");
  const [category, setCategory] = useState("全部");
  const list = items.filter((i) =>
    tab === "Shorts"
      ? i.folder === "Shorts"
      : tab === "订阅"
        ? i.folder === "订阅"
        : tab === "播放列表"
          ? i.favorite || i.folder === "播放列表"
          : category === "全部" || i.folder === category,
  );
  return (
    <div className="catalog-skin youtube-ui">
      <Header p={p} />
      <SearchBox value={q} set={setQ} />
      <div className="youtube-chips">
        {["全部", ...groupItems(items).filter((g) => g !== "未分类")].map(
          (g) => (
            <button
              className={category === g ? "selected" : ""}
              key={g}
              onClick={() => setCategory(g)}
            >
              {g}
            </button>
          ),
        )}
      </div>
      <div className="catalog-scroll">
        <div className={tab === "Shorts" ? "youtube-shorts" : "youtube-videos"}>
          {list.map((i) => (
            <article key={i.id}>
              <button className="youtube-thumb" onClick={() => p.onItem(i)}>
                <Media item={i} />
                {meta(i, "duration") && <time>{meta(i, "duration")}</time>}
              </button>
              <button className="youtube-byline" onClick={() => p.onItem(i)}>
                <Avatar name={i.sender} />
                <div>
                  <strong>{i.title}</strong>
                  <small>
                    {i.sender} · {meta(i, "views", "—")} 次播放
                  </small>
                </div>
              </button>
            </article>
          ))}
        </div>
        <Empty items={list} />
      </div>
      <Tabs
        tabs={["首页", "Shorts", "订阅", "播放列表"]}
        value={tab}
        set={setTab}
        icons={[<Home />, <Video />, <Users />, <User />]}
      />
    </div>
  );
}
export function BilibiliSkin(p: Props) {
  const profile = p.items.find((i) => meta(i, "profile") === "true");
  const { tab, setTab, q, setQ, items } = useContent(
    p,
    profile ? "主页" : "首页",
  );
  const [category, setCategory] = useState("推荐");
  const [followed, setFollowed] = useSkinState<boolean>(
    p,
    `followed-${profile?.sender ?? "bilibili"}`,
    meta(profile, "followingState") === "已关注",
  );
  const videos = items.filter((i) => i.id !== profile?.id);
  if (!profile) {
    const list =
      tab === "历史"
        ? videos.filter((i) => i.folder === "历史")
        : tab === "动态"
          ? videos.filter((i) => i.folder === "动态")
          : category === "推荐"
            ? videos
            : videos.filter((i) => i.folder === category);
    return (
      <div className="catalog-skin bilibili-ui">
        <Header p={p} />
        <div className="bili-search">
          <Avatar name={p.owner ?? "我"} />
          <SearchBox value={q} set={setQ} />
        </div>
        <div className="bili-categories">
          {["推荐", "动画", "音乐", "生活"].map((c) => (
            <button
              key={c}
              className={category === c ? "selected" : ""}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="catalog-scroll">
          <div className="bili-grid">
            {list.map((i) => (
              <button key={i.id} onClick={() => p.onItem(i)}>
                <div>
                  <Media item={i} />
                  <small>
                    <Play size={10} />
                    {meta(i, "views", "—")}
                    <time>{meta(i, "duration")}</time>
                  </small>
                </div>
                <strong>{i.title}</strong>
                <span>UP · {i.sender}</span>
              </button>
            ))}
          </div>
          <Empty items={list} />
        </div>
        <Tabs
          tabs={["首页", "动态", "历史"]}
          value={tab}
          set={setTab}
          icons={[<Home />, <MessageCircle />, <User />]}
        />
      </div>
    );
  }
  const shown = tab === "动态" ? [] : videos;
  return (
    <div className="catalog-skin bilibili-ui bili-ios">
      <div className="catalog-scroll bili-ios-scroll">
        <section className="bili-ios-banner">
          {profile.media && <img src={profile.media} alt="" />}
          <div className="bili-ios-nav">
            <button aria-label="返回" onClick={p.onBack}>
              <ChevronLeft size={26} />
            </button>
            <span>
              <button aria-label="私信">
                <MessageCircle size={20} />
              </button>
              <button aria-label="搜索">
                <Search size={20} />
              </button>
              <button aria-label="更多">
                <MoreHorizontal size={22} />
              </button>
            </span>
          </div>
        </section>
        <section className="bili-ios-profile">
          <div className="bili-ios-head">
            <span className="bili-ios-avatar-wrap">
              <img
                className="bili-ios-avatar"
                src={profile.avatar}
                alt={profile.sender}
              />
              <i className="bili-ios-zap">
                <Zap size={13} fill="currentColor" />
              </i>
            </span>
            <div className="bili-ios-right">
              <div className="bili-ios-stats">
                <span>
                  <strong>{meta(profile, "followers", "—")}</strong>
                  <small>粉丝</small>
                </span>
                <span>
                  <strong>{meta(profile, "following", "—")}</strong>
                  <small>关注</small>
                </span>
                <span>
                  <strong>{meta(profile, "likes", "—")}</strong>
                  <small>获赞</small>
                </span>
              </div>
              <div className="bili-ios-actions">
                <button
                  className={followed ? "bili-ios-followed" : "bili-ios-follow"}
                  aria-pressed={followed}
                  onClick={() => setFollowed(!followed)}
                >
                  {followed ? (
                    <>
                      <Menu size={15} /> 已关注
                    </>
                  ) : (
                    "+ 关注"
                  )}
                </button>
                <button className="bili-ios-dropdown" aria-label="关注设置">
                  <ChevronDown size={17} />
                </button>
              </div>
            </div>
          </div>
          <h2>
            {profile.sender}
            <em className="bili-level">{meta(profile, "level")}</em>
          </h2>
          <p className="bili-ios-official">
            <i className="bili-ios-zap small">
              <Zap size={11} fill="currentColor" />
            </i>
            <span>{meta(profile, "certification")}</span>
            <a>详情</a>
          </p>
          <p className="bili-ios-sign">{profile.body}</p>
          <p className="bili-ios-ip">
            <em>IP</em> IP属地：{meta(profile, "ipLocation")}
          </p>
        </section>
        <nav className="bili-ios-tabs">
          {["主页", "动态", "投稿"].map((t) => (
            <button
              key={t}
              className={tab === t ? "selected" : ""}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </nav>
        {tab !== "动态" ? (
          <section className="bili-ios-section">
            <div className="bili-ios-chips">
              <button className="selected">视频</button>
              <button>图文</button>
            </div>
            <div className="bili-ios-playall">
              <span>
                <Play size={13} fill="currentColor" /> 播放全部
              </span>
              <span className="sort">
                <Menu size={14} /> 最新发布
              </span>
            </div>
            <div className="bili-ios-list">
              {shown.map((i) => (
                <button
                  key={i.id}
                  className="bili-ios-row"
                  onClick={() => p.onItem(i)}
                >
                  <span className="bili-ios-cover">
                    {i.media?.startsWith("data:video/") ? (
                      <video src={i.media} muted playsInline preload="metadata" />
                    ) : (
                      <img src={i.media} alt="" />
                    )}
                    <small>
                      <time>{meta(i, "duration")}</time>
                    </small>
                    <i className="bili-ios-progress" />
                  </span>
                  <span className="bili-ios-video-text">
                    <strong>{i.title}</strong>
                    <small>
                      {Number(i.time?.slice(5, 7))}月
                      {Number(i.time?.slice(8, 10))}日
                    </small>
                    <span className="bili-ios-row-meta">
                      <em>▷ {meta(i, "views")}</em>
                      <em>▤ {meta(i, "danmaku")}</em>
                      <MoreHorizontal size={16} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <p className="bili-ios-nomore">再怎么找也没有啦</p>
          </section>
        ) : (
          <p className="bili-ios-empty">暂无内容</p>
        )}
      </div>
    </div>
  );
}
export function BilibiliVideoDetail({
  item,
  back,
}: {
  item: Item;
  back: () => void;
}) {
  const bvid = String(item.meta?.bvid ?? "");
  const [tab, setTab] = useState("简介");
  return (
    <div className="phone-content bili-video-page">
      <div className="bili-video-player">
        {item.media?.startsWith("data:video/") ? (
          <video
            src={item.media}
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <iframe
            title={item.title}
            src={`https://player.bilibili.com/player.html?bvid=${bvid}&page=1&autoplay=0&danmaku=1`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
      <div className="bili-video-sheet">
        <div className="bili-video-tabs">
          <button
            className={tab === "简介" ? "selected" : ""}
            onClick={() => setTab("简介")}
          >
            简介
          </button>
          <button
            className={tab === "评论" ? "selected" : ""}
            onClick={() => setTab("评论")}
          >
            评论 <small>{meta(item, "comments")}</small>
          </button>
          <span className="bili-danmaku-input">点我发弹幕</span>
          <button className="bili-danmaku-toggle" aria-label="弹幕开关">
            弹
          </button>
        </div>
        {tab === "评论" ? (
          <div className="bili-video-body">
            <div className="bili-comment-input">说点什么吧…</div>
          </div>
        ) : (
          <div className="bili-video-body">
            <div className="bili-up-row">
              <span className="bili-up-avatar">
                <img src={item.avatar} alt={item.sender} />
                <i className="bili-ios-zap small">
                  <Zap size={9} fill="currentColor" />
                </i>
              </span>
              <div>
                <strong>{item.sender}</strong>
                <small>
                  {meta(item, "followers")}粉丝 1视频 IP属地：
                  {meta(item, "ipLocation")}
                </small>
              </div>
              <button className="bili-up-follow">
                <Menu size={14} /> 已关注
              </button>
            </div>
            <h2 className="bili-video-title">
              <span>{item.title}</span>
              <ChevronDown size={19} />
            </h2>
            <p className="bili-video-meta">
              <span>▷ {meta(item, "views")}</span>
              <span>▤ {meta(item, "danmaku")}</span>
              <span>
                {item.time?.slice(0, 4)}年{Number(item.time?.slice(5, 7))}月
                {Number(item.time?.slice(8, 10))}日 {item.time?.slice(11, 16)}
              </span>
              <span>{meta(item, "watching")}</span>
            </p>
            <div className="bili-video-actions">
              <span className="active">
                <ThumbsUp size={23} fill="currentColor" />
                {meta(item, "likes")}
              </span>
              <span>
                <ThumbsDown size={23} fill="currentColor" />
                不喜欢
              </span>
              <span className="active">
                <CircleDollarSign size={24} fill="currentColor" />
                {meta(item, "coins")}
              </span>
              <span className="active">
                <Star size={24} fill="currentColor" />
                {meta(item, "favorites")}
              </span>
              <span>
                <Share2 size={23} fill="currentColor" />
                {meta(item, "shares")}
              </span>
            </div>
            <span className="bili-video-tag">
              # {meta(item, "tag")} <ChevronRight size={14} />
            </span>
            <button className="bili-video-back" onClick={back}>
              返回主页
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
function VerticalVideo({ p, item }: { p: Props; item: Item }) {
  const [liked, setLiked] = useSkinState<boolean>(p, `liked-${item.id}`, false),
    [saved, setSaved] = useSkinState<boolean>(p, `saved-${item.id}`, false);
  return (
    <article className="vertical-video">
      <Media item={item} />
      <div className="vertical-actions">
        <button
          aria-label={`作者${item.sender}`}
          onClick={() => p.onItem(item)}
        >
          <Avatar name={item.sender} />
        </button>
        <button
          aria-label={`喜欢${item.title}`}
          onClick={() => setLiked(!liked)}
        >
          <Heart size={29} fill={liked ? "#f44368" : "white"} />
          <small>{item.likes + (liked ? 1 : 0)}</small>
        </button>
        <button aria-label={`评论${item.title}`} onClick={() => p.onItem(item)}>
          <MessageCircle size={29} />
          <small>{item.comments.length}</small>
        </button>
        <button
          aria-label={`收藏${item.title}`}
          onClick={() => setSaved(!saved)}
        >
          <Bookmark size={27} fill={saved ? "#f8cc55" : "none"} />
        </button>
      </div>
      <button className="vertical-caption" onClick={() => p.onItem(item)}>
        <strong>@{item.sender}</strong>
        <p>{item.body}</p>
        <small>
          <Music size={11} />
          {item.title}
        </small>
      </button>
    </article>
  );
}
export function DouyinSkin(p: Props) {
  const { tab, setTab, items } = useContent(p, "推荐");
  const list = tab === "推荐" ? items : items.filter((i) => i.folder === tab);
  return (
    <div className="catalog-skin douyin-ui">
      <Header p={p} />
      <div className="douyin-top">
        {["同城", "关注", "推荐"].map((t) => (
          <button
            className={tab === t ? "selected" : ""}
            key={t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="vertical-feed">
        {list.map((i) => (
          <VerticalVideo key={i.id} p={p} item={i} />
        ))}
        <Empty items={list} />
      </div>
      <Tabs
        tabs={["推荐", "关注", "我"]}
        value={tab}
        set={setTab}
        icons={[<Home />, <Users />, <User />]}
      />
    </div>
  );
}
export function TikTokSkin(p: Props) {
  const { tab, setTab, items } = useContent(p, "For You");
  const list =
    tab === "For You"
      ? items
      : tab === "Following"
        ? items.filter((i) => i.folder === "关注" || i.folder === "Following")
        : items.filter((i) => i.folder === "个人主页");
  return (
    <div className="catalog-skin tiktok-ui">
      <Header p={p} />
      <div className="tiktok-top">
        <button
          className={tab === "Following" ? "selected" : ""}
          onClick={() => setTab("Following")}
        >
          Following
        </button>
        <button
          className={tab === "For You" ? "selected" : ""}
          onClick={() => setTab("For You")}
        >
          For You
        </button>
      </div>
      <div className="vertical-feed">
        {list.map((i) => (
          <VerticalVideo key={i.id} p={p} item={i} />
        ))}
        <Empty items={list} />
      </div>
      <Tabs
        tabs={["For You", "Following", "Profile"]}
        value={tab}
        set={setTab}
        icons={[<Home />, <Users />, <User />]}
      />
    </div>
  );
}
export function NetflixSkin(p: Props) {
  const { tab, setTab, q, setQ, items } = useContent(p, "首页");
  const [saved, setSaved] = useSkinState<string[]>(p, "saved", []);
  const list =
    tab === "我的片单"
      ? items.filter((i) => i.favorite || saved.includes(i.id))
      : items;
  const featured = list[0];
  return (
    <div className="catalog-skin netflix-ui">
      <Header p={p} />
      <div className="catalog-scroll">
        <SearchBox value={q} set={setQ} />
        {featured && tab === "首页" && (
          <div className="netflix-feature">
            <Media item={featured} />
            <div>
              <strong>{featured.title}</strong>
              <small>
                {meta(featured, "year")} · {meta(featured, "genre")} ·{" "}
                {meta(featured, "duration")}
              </small>
              <button onClick={() => p.onItem(featured)}>
                <Play size={16} />
                播放 / 详情
              </button>
              <button
                onClick={() =>
                  setSaved(
                    saved.includes(featured.id)
                      ? saved.filter((id) => id !== featured.id)
                      : [...saved, featured.id],
                  )
                }
              >
                {saved.includes(featured.id) ? (
                  <Check size={16} />
                ) : (
                  <Plus size={16} />
                )}
                我的片单
              </button>
            </div>
          </div>
        )}
        {groupItems(list, "影片").map((g) => (
          <section className="netflix-shelf" key={g}>
            <h3>{g}</h3>
            <div>
              {list
                .filter((i) => (i.folder || "影片") === g)
                .map((i) => (
                  <button key={i.id} onClick={() => p.onItem(i)}>
                    <Media item={i} />
                    <strong>{i.title}</strong>
                  </button>
                ))}
            </div>
          </section>
        ))}
        <Empty items={list} />
      </div>
      <Tabs
        tabs={["首页", "我的片单"]}
        value={tab}
        set={setTab}
        icons={[<Home />, <Bookmark />]}
      />
    </div>
  );
}

