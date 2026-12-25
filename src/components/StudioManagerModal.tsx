import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { ALBUM_CATEGORIES } from '../data/portfolioData';
import type {
  Album,
  AlbumCategory,
  AlbumLayout,
  AlbumTheme,
  MediaKind,
  ModelProfile,
} from '../types/portfolio';
import { exportPortfolioJson } from '../utils/storage';

interface StudioManagerModalProps {
  open: boolean;
  albums: Album[];
  profile: ModelProfile;
  onClose: () => void;
  onUpdateAlbums: (albums: Album[]) => void;
  onResetDefaults: () => void;
}

const VALID_CATEGORIES = ALBUM_CATEGORIES.filter(
  (c): c is Exclude<AlbumCategory, 'Tất cả'> => c !== 'Tất cả'
);

export function StudioManagerModal({
  open,
  albums,
  profile,
  onClose,
  onUpdateAlbums,
  onResetDefaults,
}: StudioManagerModalProps) {
  const [selectedId, setSelectedId] = useState<string>(albums[0]?.id ?? '');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaCaption, setNewMediaCaption] = useState('');
  const [newMediaType, setNewMediaType] = useState<MediaKind>('image');
  const [notice, setNotice] = useState<string | null>(null);

  const sorted = [...albums].sort((a, b) => a.order - b.order);
  const selected = sorted.find((a) => a.id === selectedId) ?? sorted[0] ?? null;

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 2600);
  };

  const updateAlbum = (id: string, patch: Partial<Album>) => {
    const next = albums.map((a) => (a.id === id ? { ...a, ...patch } : a));
    onUpdateAlbums(next);
  };

  const handleCreateAlbum = () => {
    const nextNum = String(albums.length + 1).padStart(2, '0');
    const created: Album = {
      id: `album-${Date.now()}`,
      order: albums.length + 1,
      numberLabel: nextNum,
      title: `Bộ ảnh mới ${nextNum}`,
      category: 'Thời trang',
      categoryDetail: 'Concept mới',
      year: String(new Date().getFullYear()),
      shortDesc: 'Mô tả ngắn cho bộ ảnh mới.',
      story: 'Chia sẻ cảm hứng, ánh sáng và câu chuyện đằng sau bộ ảnh.',
      concept: 'Trang phục, bối cảnh, phong cách.',
      coverImage: './images/albums/01/01.jpg',
      coverPosition: '50% 20%',
      layout: 'magazine',
      theme: 'dark-cinematic',
      galleryStyle: 'cobalt-frame',
      palette: {
        bg: '#132D7A',
        surface: '#1C3B96',
        text: '#F7F1F3',
        muted: '#C8D3F0',
        accent: '#E4B2C0',
        accentText: '#1A1120',
        glow: 'rgba(228, 178, 192, 0.28)',
        border: 'rgba(247, 241, 243, 0.18)',
      },
      credits: {
        photographer: 'Đang cập nhật',
        stylist: 'Đang cập nhật',
        makeup: 'Đang cập nhật',
        location: 'Hà Nội',
      },
      media: [],
    };
    onUpdateAlbums([...albums, created]);
    setSelectedId(created.id);
    flashNotice('Đã tạo bộ ảnh mới');
  };

  const handleDeleteAlbum = (id: string) => {
    if (albums.length <= 1) {
      flashNotice('Cần giữ lại ít nhất một bộ ảnh');
      return;
    }
    const next = albums
      .filter((a) => a.id !== id)
      .map((a, idx) => ({ ...a, order: idx + 1 }));
    onUpdateAlbums(next);
    setSelectedId(next[0]?.id ?? '');
    flashNotice('Đã xóa bộ ảnh');
  };

  const handleMove = (id: string, dir: -1 | 1) => {
    const idx = sorted.findIndex((a) => a.id === id);
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    const reindexed = copy.map((a, i) => ({ ...a, order: i + 1 }));
    onUpdateAlbums(reindexed);
  };

  const handleAddMedia = () => {
    if (!selected || !newMediaUrl.trim()) return;
    const item = {
      id: `media-${Date.now()}`,
      src: newMediaUrl.trim(),
      type: newMediaType,
      caption: newMediaCaption.trim() || undefined,
    };
    updateAlbum(selected.id, {
      media: [...selected.media, item],
      coverImage: selected.coverImage || item.src,
    });
    setNewMediaUrl('');
    setNewMediaCaption('');
    flashNotice('Đã thêm nội dung vào bộ ảnh');
  };

  const handleRemoveMedia = (mediaId: string) => {
    if (!selected) return;
    updateAlbum(selected.id, {
      media: selected.media.filter((m) => m.id !== mediaId),
    });
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-0 backdrop-blur-md sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="paper-texture flex h-full w-full max-w-6xl flex-col overflow-hidden border-2 border-dashed border-[#A1182F]/35 bg-[#FFFAF2] text-[#2A1522] shadow-2xl sm:h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#A1182F]/25 bg-[#F9DFE6]/55 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-display text-2xl font-semibold italic text-[#5C1024]">
                Quản lý bộ ảnh
              </h2>
              <p className="text-xs text-[#6A4754]">
                Chỉnh sửa nội dung, đổi ảnh bìa, phối màu nền, sắp xếp thứ tự
                hoặc bổ sung ảnh, GIF, WebP động và video.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  exportPortfolioJson(albums, profile);
                  flashNotice('Đã tải tệp JSON sao lưu');
                }}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#A1182F]/30 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#5C1024] hover:border-[#A1182F] hover:bg-[#F9DFE6] sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Xuất JSON</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  flashNotice('Đã khôi phục 12 bộ ảnh gốc');
                }}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#A1182F]/30 bg-white/80 px-3 py-1.5 text-xs font-medium text-[#5C1024] hover:border-[#A1182F] hover:bg-[#F9DFE6] sm:inline-flex"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Khôi phục gốc</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng trình quản lý"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5C1024] hover:bg-[#A1182F]/10"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {notice && (
            <div className="bg-gradient-to-r from-[#8C1830] to-[#1638A8] px-6 py-2 text-xs text-white">
              {notice}
            </div>
          )}

          {/* Split pane */}
          <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-12">
            <div className="flex flex-col border-b border-dashed border-[#A1182F]/20 bg-[#FBF1F0] md:col-span-4 md:border-r md:border-b-0">
              <div className="flex items-center justify-between border-b border-dashed border-[#A1182F]/20 px-4 py-3">
                <span className="text-xs font-medium text-[#6A4754] tabular-nums">
                  Danh sách ({albums.length})
                </span>
                <button
                  type="button"
                  onClick={handleCreateAlbum}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#A1182F] px-3 py-1.5 text-xs font-medium text-[#FFF8EC] hover:bg-[#1D3FA8]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Thêm bộ ảnh</span>
                </button>
              </div>

              <div className="max-h-52 flex-1 divide-y divide-dashed divide-[#A1182F]/15 overflow-y-auto md:max-h-none">
                {sorted.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 px-4 py-3 transition-colors ${
                      selected?.id === item.id
                        ? 'bg-[#F9DFE6]'
                        : 'hover:bg-[#F9DFE6]/45'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-full border border-[#5C1024]/30"
                        style={{ backgroundColor: item.palette.bg }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#2A1522]">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#7A5161] tabular-nums">
                          {item.category} · {item.media.length} mục
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMove(item.id, -1)}
                        aria-label="Di chuyển lên"
                        className="cursor-pointer p-1 text-[#5C1024]/65 hover:text-[#A1182F] disabled:opacity-25"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === sorted.length - 1}
                        onClick={() => handleMove(item.id, 1)}
                        aria-label="Di chuyển xuống"
                        className="cursor-pointer p-1 text-[#5C1024]/65 hover:text-[#A1182F] disabled:opacity-25"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6 md:col-span-8">
              {selected ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#A1182F]/20 pb-4">
                    <h3 className="font-display text-2xl font-semibold italic text-[#5C1024]">
                      {selected.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleDeleteAlbum(selected.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#A1182F] hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Xóa bộ ảnh này</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs">
                      <span className="mb-1.5 block font-medium text-[#5C1024]">
                        Tên bộ ảnh
                      </span>
                      <input
                        type="text"
                        value={selected.title}
                        onChange={(e) =>
                          updateAlbum(selected.id, { title: e.target.value })
                        }
                        className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                      />
                    </label>

                    <label className="block text-xs">
                      <span className="mb-1.5 block font-medium text-[#5C1024]">
                        Danh mục
                      </span>
                      <select
                        value={selected.category}
                        onChange={(e) =>
                          updateAlbum(selected.id, {
                            category: e.target.value as Exclude<
                              AlbumCategory,
                              'Tất cả'
                            >,
                          })
                        }
                        className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                      >
                        {VALID_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block text-xs">
                      <span className="mb-1.5 block font-medium text-[#5C1024]">
                        Bố cục triển lãm
                      </span>
                      <select
                        value={selected.layout}
                        onChange={(e) =>
                          updateAlbum(selected.id, {
                            layout: e.target.value as AlbumLayout,
                          })
                        }
                        className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                      >
                        <option value="magazine">Tạp chí</option>
                        <option value="fullbleed">Toàn khung</option>
                        <option value="asymmetric">Sổ lưu niệm</option>
                        <option value="horizontal">Cuộn ngang</option>
                      </select>
                    </label>

                    <label className="block text-xs">
                      <span className="mb-1.5 block font-medium text-[#5C1024]">
                        Nhóm sắc thái
                      </span>
                      <select
                        value={selected.theme}
                        onChange={(e) =>
                          updateAlbum(selected.id, {
                            theme: e.target.value as AlbumTheme,
                          })
                        }
                        className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                      >
                        <option value="dark-cinematic">Điện ảnh tối</option>
                        <option value="crimson-editorial">Đỏ rượu kịch tính</option>
                        <option value="warm-vintage">Cổ điển ấm áp</option>
                        <option value="airy-magazine">Thanh lịch sáng</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs">
                    <span className="mb-1.5 block font-medium text-[#5C1024]">
                      Đường dẫn ảnh bìa độc lập
                    </span>
                    <input
                      type="text"
                      value={selected.coverImage}
                      onChange={(e) =>
                        updateAlbum(selected.id, { coverImage: e.target.value })
                      }
                      className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs">
                    <span className="mb-1.5 block font-medium text-[#5C1024]">
                      Mô tả ngắn ngoài thư viện
                    </span>
                    <input
                      type="text"
                      value={selected.shortDesc}
                      onChange={(e) =>
                        updateAlbum(selected.id, { shortDesc: e.target.value })
                      }
                      className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs">
                    <span className="mb-1.5 block font-medium text-[#5C1024]">
                      Câu chuyện &amp; cảm hứng
                    </span>
                    <textarea
                      rows={3}
                      value={selected.story}
                      onChange={(e) =>
                        updateAlbum(selected.id, { story: e.target.value })
                      }
                      className="w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-sm text-[#2A1522] focus:border-[#A1182F] focus:outline-none"
                    />
                  </label>

                  <div className="border-t border-dashed border-[#A1182F]/20 pt-5">
                    <h4 className="text-xs font-semibold text-[#5C1024]">
                      Thêm ảnh / GIF / WebP động / Video vào bộ ảnh
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <select
                        value={newMediaType}
                        onChange={(e) =>
                          setNewMediaType(e.target.value as MediaKind)
                        }
                        className="border border-[#A1182F]/25 bg-white px-3 py-2 text-xs text-[#2A1522] sm:col-span-3"
                      >
                        <option value="image">Ảnh tĩnh</option>
                        <option value="gif">GIF động</option>
                        <option value="webp">WebP động</option>
                        <option value="video">Video MP4</option>
                      </select>
                      <input
                        type="text"
                        value={newMediaUrl}
                        onChange={(e) => setNewMediaUrl(e.target.value)}
                        placeholder="Dán đường dẫn media..."
                        className="border border-[#A1182F]/25 bg-white px-3 py-2 text-xs text-[#2A1522] placeholder:text-[#9A7482] sm:col-span-6"
                      />
                      <button
                        type="button"
                        onClick={handleAddMedia}
                        className="cursor-pointer rounded-full bg-[#A1182F] px-4 py-2 text-xs font-medium text-[#FFF8EC] hover:bg-[#1D3FA8] sm:col-span-3"
                      >
                        Thêm mục
                      </button>
                    </div>
                    <input
                      type="text"
                      value={newMediaCaption}
                      onChange={(e) => setNewMediaCaption(e.target.value)}
                      placeholder="Chú thích ảnh (tùy chọn)..."
                      className="mt-2.5 w-full border border-[#A1182F]/25 bg-white px-3 py-2 text-xs text-[#2A1522] placeholder:text-[#9A7482]"
                    />

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {selected.media.map((m) => (
                        <div
                          key={m.id}
                          className="group relative overflow-hidden border border-white/15 bg-[#1B1822]"
                        >
                          <div className="aspect-[3/4]">
                            {m.type === 'video' ? (
                              <video
                                src={m.src}
                                muted
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <img
                                src={m.src}
                                alt={m.caption ?? ''}
                                className="h-full w-full object-cover object-top"
                              />
                            )}
                          </div>
                          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/75 px-2 py-1 text-[10px] text-white">
                            <span className="truncate">{m.type}</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateAlbum(selected.id, {
                                    coverImage: m.src,
                                  })
                                }
                                className="cursor-pointer underline hover:text-[#EBBFCF]"
                              >
                                Đặt bìa
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveMedia(m.id)}
                                aria-label="Xóa mục"
                                className="cursor-pointer hover:text-[#EBBFCF]"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
