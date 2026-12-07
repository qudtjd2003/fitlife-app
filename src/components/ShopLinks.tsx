import { ExternalLink, ShoppingBag } from 'lucide-react';

type Shop = {
  id: string;
  name: string;
  desc: string;
  url: string;
  tint: string;
  initial: string;
};

const SHOPS: Shop[] = [
  {
    id: 's1',
    name: '제로투히어로',
    desc: '국내 1위 가성비 손목보호대 & 스트랩 전문',
    url: 'https://zerotohero.co.kr/',
    tint: 'from-emerald-500 to-emerald-600',
    initial: 'Z',
  },
  {
    id: 's2',
    name: '하디로어',
    desc: '고품질 리프팅 벨트 & 헬스 그립 전문',
    url: 'https://smartstore.naver.com/hardyroar',
    tint: 'from-amber-500 to-orange-600',
    initial: 'H',
  },
  {
    id: 's3',
    name: '멜킨스포츠',
    desc: '초보자부터 상급자까지 홈트/헬스 종합 용품',
    url: 'https://melkinsports.com/',
    tint: 'from-sky-500 to-blue-600',
    initial: 'M',
  },
];

export default function ShopLinks() {
  return (
    <div className="px-5 mt-6">
      <div className="flex items-center gap-2 mb-3">
        <ShoppingBag size={18} className="text-emerald-600" />
        <h2 className="font-bold text-gray-900">추천 헬스 보호구 / 장비 쇼핑몰</h2>
      </div>

      <div className="space-y-3">
        {SHOPS.map((shop) => (
          <a
            key={shop.id}
            href={shop.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 p-4 bg-white rounded-2xl border border-gray-100 active:scale-[0.98] transition-transform group"
          >
            {/* 브랜드 로고 자리 */}
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${shop.tint} flex items-center justify-center shrink-0`}>
              <span className="text-white font-bold text-lg">{shop.initial}</span>
            </div>

            {/* 정보 */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-900 text-sm">{shop.name}</p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{shop.desc}</p>
            </div>

            {/* 바로가기 버튼 */}
            <div className="shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <ExternalLink size={12} />
              바로가기
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
