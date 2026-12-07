import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';

type Creator = {
  id: string;
  name: string;
  tag: string;
  videoTitle: string;
  description: string;
  thumbnail: string;
  channelUrl: string;
};

const WORKOUT_CREATORS: Creator[] = [
  {
    id: 'cw1',
    name: '피지컬갤러리',
    tag: '자세/교정',
    videoTitle: '거북목·어깨 교정 루틴 BEST',
    description: '오늘 10분만 투자하세요 — 어깨 펴지는 자세 교정 운동',
    thumbnail: 'https://images.pexels.com/photos/8038685/pexels-photo-8038685.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    channelUrl: 'https://www.youtube.com/@physicalgallery',
  },
  {
    id: 'cw2',
    name: '힙으뜸',
    tag: '전신 홈트',
    videoTitle: '장비 없이 전신 홈트 20분',
    description: '아령도 매트도 필요 없는 집에서 하는 전신 유산소+근력',
    thumbnail: 'https://images.pexels.com/photos/8032970/pexels-photo-8032970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    channelUrl: 'https://www.youtube.com/@euddeume',
  },
  {
    id: 'cw3',
    name: '김계란',
    tag: '웨이트 기초',
    videoTitle: '웨이트 초보가 꼭 알아야 할 5가지',
    description: '스쿼트·벤치·데드 자세부터 세트 설계까지 기초 완전정복',
    thumbnail: 'https://images.pexels.com/photos/4720793/pexels-photo-4720793.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    channelUrl: 'https://www.youtube.com/@KimGyeRan',
  },
];

const MEAL_CREATORS: Creator[] = [
  {
    id: 'cm1',
    name: '핏블리',
    tag: '영양/식단',
    videoTitle: '다이어터 식단 구성의 정석',
    description: '탄단지 비율부터 식단 짜는 법까지 — 영양 균형 완벽 가이드',
    thumbnail: 'https://images.pexels.com/photos/842545/pexels-photo-842545.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    channelUrl: 'https://www.youtube.com/@fitvely',
  },
  {
    id: 'cm2',
    name: '디디미니',
    tag: '다이어트 레시피',
    videoTitle: '500kcal 아래 다이어트 한 끼 3종',
    description: '간단·포만감·맛까지 — 포기 못 하는 다이어트 레시피 모음',
    thumbnail: 'https://images.pexels.com/photos/6109107/pexels-photo-6109107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    channelUrl: 'https://www.youtube.com/@didimini',
  },
];

type TabKey = 'workout' | 'meal';

export default function CreatorTips() {
  const [tab, setTab] = useState<TabKey>('workout');
  const creators = tab === 'workout' ? WORKOUT_CREATORS : MEAL_CREATORS;

  return (
    <div className="px-5 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-gray-900">인기 크리에이터의 운동 &amp; 식단 꿀팁</h2>
      </div>

      {/* 탭 전환 */}
      <div className="flex gap-2 mb-4">
        {(['workout', 'meal'] as TabKey[]).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                active ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200' : 'bg-white border border-gray-200 text-gray-500'
              }`}
            >
              {t === 'workout' ? '운동 추천' : '식단 추천'}
            </button>
          );
        })}
      </div>

      {/* 카드 캐러셀 */}
      <div className="-mx-5 px-5 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x snap-mandatory">
        <div className="flex flex-nowrap gap-3 pr-5">
          {creators.map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <a
      href={creator.channelUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="snap-start shrink-0 w-[75%] max-w-[300px] bg-white rounded-2xl border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform group"
    >
      {/* 썸네일 */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={creator.thumbnail}
          alt={creator.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-2 left-3 flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-white/90 text-emerald-700 text-[10px] font-bold">
            {creator.tag}
          </span>
        </div>
        <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
          <Play size={14} className="text-emerald-600 fill-emerald-600 ml-0.5" />
        </div>
      </div>

      {/* 본문 */}
      <div className="p-3.5">
        <p className="font-bold text-gray-900 text-sm">{creator.name}</p>
        <p className="text-xs font-medium text-gray-700 mt-1 line-clamp-1">{creator.videoTitle}</p>
        <p className="text-[11px] text-gray-500 mt-1 leading-relaxed line-clamp-2">{creator.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
            <ExternalLink size={12} />
            유튜브 바로가기
          </span>
          <span className="text-[10px] text-gray-400">YouTube</span>
        </div>
      </div>
    </a>
  );
}
