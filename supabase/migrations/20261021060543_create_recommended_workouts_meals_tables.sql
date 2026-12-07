/*
# Create recommended workouts and meals tables (single-tenant, no auth)

Moves the hardcoded recommendation library (WORKOUTS + MEALS arrays) from the
frontend into the Supabase database so ALL app data lives in one place.

1. New Tables
- `recommended_workouts`: library of workout recommendations.
  - id (text pk), name (text), category (text: diet/strength/stamina/stretch),
    duration_min (int), calories (int), difficulty (text: 초급/중급/상급),
    body_target (text), icon (text), description (text), sort_order (int)
- `recommended_meals`: library of meal recommendations.
  - id (text pk), name (text), category (text: lose/gain/balance/quick/vegan),
    meal_type (text: 아침/점심/저녁/간식), calories (int),
    carbs_g (numeric), protein_g (numeric), fat_g (numeric), recipe (text), sort_order (int)
2. Security
- Enable RLS on both tables.
- Single-tenant (no sign-in): allow anon + authenticated SELECT only (read-only reference data).
3. Seed data
- Inserts all 26 workouts and 30 meals from the frontend library.
*/

CREATE TABLE IF NOT EXISTS recommended_workouts (
  id text PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  duration_min int NOT NULL DEFAULT 0,
  calories int NOT NULL DEFAULT 0,
  difficulty text NOT NULL DEFAULT '초급',
  body_target text NOT NULL DEFAULT '전신',
  icon text NOT NULL DEFAULT '🏃',
  description text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0
);

ALTER TABLE recommended_workouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_recommended_workouts" ON recommended_workouts;
CREATE POLICY "anon_select_recommended_workouts" ON recommended_workouts FOR SELECT
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS recommended_meals (
  id text PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  meal_type text NOT NULL DEFAULT '아침',
  calories int NOT NULL DEFAULT 0,
  carbs_g numeric NOT NULL DEFAULT 0,
  protein_g numeric NOT NULL DEFAULT 0,
  fat_g numeric NOT NULL DEFAULT 0,
  recipe text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0
);

ALTER TABLE recommended_meals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_recommended_meals" ON recommended_meals;
CREATE POLICY "anon_select_recommended_meals" ON recommended_meals FOR SELECT
  TO anon, authenticated USING (true);

-- Seed workouts (idempotent: INSERT ... ON CONFLICT DO NOTHING)
INSERT INTO recommended_workouts (id, name, category, duration_min, calories, difficulty, body_target, icon, description, sort_order) VALUES
  ('w-d1', '조깅', 'diet', 30, 280, '초급', '하체', '🏃', '가볍게 땀이 날 정도의 페이스로 30분 조깅', 1),
  ('w-d2', '버피 테스트', 'diet', 15, 200, '상급', '전신', '🔥', '버피 10회 × 5세트, 세트 간 30초 휴식', 2),
  ('w-d3', '타바타 인터벌', 'diet', 20, 260, '중급', '전신', '⚡', '20초 운동 10초 휴식 × 8사이클, 스쿼트·점프잭·마운틴클라이머', 3),
  ('w-d4', '사이클 (실내)', 'diet', 40, 320, '초급', '하체', '🚴', '실내 자전거로 중강도 40분, 심박수 130 유지', 4),
  ('w-d5', '줄넘기', 'diet', 15, 180, '중급', '전신', '🪢', '1분 줄넘기 30초 휴식 × 10세트', 5),
  ('w-d6', '계단 오르기', 'diet', 20, 200, '초급', '하체', '🪜', '계단 5층 오르내리기 20분 반복', 6),
  ('w-d7', '파워워킹', 'diet', 45, 250, '초급', '전신', '🚶', '빠른 걸음 45분, 팔 크게 흔들며 전신 사용', 7),
  ('w-s1', '스쿼트 & 데드리프트', 'strength', 45, 350, '중급', '하체', '🏋️', '스쿼트 5×8, 데드리프트 4×6, 60% 1RM 강도', 8),
  ('w-s2', '벤치프레스 세트', 'strength', 30, 220, '중급', '상체', '🤸', '벤치프레스 5×6, 인클라인 프레스 3×10', 9),
  ('w-s3', '풀업 & 푸시업', 'strength', 20, 150, '상급', '상체', '💪', '풀업 맥스 4세트, 푸시업 20회 × 4세트', 10),
  ('w-s4', '덤벨 풀바디', 'strength', 35, 240, '초급', '전신', '🧗', '덤벨 7종 운동, 3세트씩 순환', 11),
  ('w-s5', '맨몸 코어 루틴', 'strength', 20, 130, '초급', '복근', '🧱', '플랭크 40초 × 3, 크런치 20회 × 3, 레그레이즈 15회 × 3', 12),
  ('w-s6', '분할 루틴 (상체일)', 'strength', 50, 320, '중급', '상체', '🦾', '등·가슴·어깨 5종 4세트씩, 8~12회', 13),
  ('w-s7', '분할 루틴 (하체일)', 'strength', 50, 380, '중급', '하체', '🦵', '스쿼트·런지·레그프레스·카프레이즈 4세트', 14),
  ('w-st1', '인터벌 러닝', 'stamina', 25, 300, '중급', '하체', '⏱️', '1분 스프린트 1분 조깅 × 10세트', 15),
  ('w-st2', '수영 자유형', 'stamina', 30, 250, '중급', '전신', '🏊', '자유형 30분, 50m당 50초 페이스', 16),
  ('w-st3', '줄줄이(사이클 러닝 스쿼트)', 'stamina', 30, 280, '중급', '전신', '🔗', '10분 사이클 → 10분 러닝 → 10분 스쿼트 순환', 17),
  ('w-st4', '등산(트레킹)', 'stamina', 60, 400, '초급', '하체', '⛰️', '완만한 산길 1시간 트레킹', 18),
  ('w-st5', '복합 유산소 루틴', 'stamina', 40, 350, '중급', '전신', '🌟', '버피·점프스쿼트·마운틴클라이머 40분 서킷', 19),
  ('w-st6', '빠른 걷기 + 스트레칭', 'stamina', 35, 180, '초급', '전신', '🚶‍♂️', '빠른 걷기 25분 + 전신 스트레칭 10분', 20),
  ('w-x1', '요가 (빈야사)', 'stretch', 40, 180, '초급', '유연성', '🧘', '호흡과 동작 연결 40분, 12가지 아사나', 21),
  ('w-x2', '필라테스', 'stretch', 30, 150, '초급', '코어', '🤸‍♀️', '코어 중심 30분, 브리지·레그서클·크럴', 22),
  ('w-x3', '폼롤러 스트레칭', 'stretch', 15, 60, '초급', '유연성', '🧶', '대퇴사두·햄스트링·등 마사지 15분', 23),
  ('w-x4', '거북목 교정 스트레칭', 'stretch', 10, 30, '초급', '상체', '🐢', '턱 당기기·어깨 롤링·목 스트레칭 10분', 24),
  ('w-x5', '전신 요가 (음양)', 'stretch', 30, 120, '중급', '유연성', '☯️', '밸런스 중심 30분 요가 루틴', 25),
  ('w-x6', '힙/골반 교정', 'stretch', 15, 50, '초급', '하체', '🦴', '힙 브릿지·클람셸·피죤 포즈 15분', 26)
ON CONFLICT (id) DO NOTHING;

-- Seed meals
INSERT INTO recommended_meals (id, name, category, meal_type, calories, carbs_g, protein_g, fat_g, recipe, sort_order) VALUES
  ('m-l1', '그릭 요거트 + 베리', 'lose', '아침', 220, 25, 18, 6, '플레인 그릭 요거트 150g에 블루베리 30g, 아몬드 10g', 1),
  ('m-l2', '닭가슴살 샐러드', 'lose', '점심', 380, 30, 40, 12, '구운 닭가슴살 150g + 로메인·방울토마토·오이, 발사믹 드레싱', 2),
  ('m-l3', '연어 구이 + 퀴노아', 'lose', '저녁', 450, 35, 35, 18, '연어 120g 구이, 퀴노아 100g, 아스파라거스 구이', 3),
  ('m-l4', '사과 + 아몬드 간식', 'lose', '간식', 150, 20, 5, 8, '사과 반 개 + 아몬드 15알', 4),
  ('m-l5', '두부 샌드위치', 'lose', '아침', 280, 28, 22, 8, '통밀빵 사이 구운 두부·토마토·시금치', 5),
  ('m-l6', '닭가슴살 현밥볶음', 'lose', '점심', 420, 38, 35, 14, '닭가슴살 150g, 현미밥 100g, 야채 볶음', 6),
  ('m-g1', '프로틴 팬케이크', 'gain', '아침', 480, 60, 30, 12, '오트밀 50g + 계란 2개 + 유청단백 1스쿱, 팬케이크로 조리', 7),
  ('m-g2', '닭가슴살 & 현미 대량', 'gain', '점심', 650, 75, 50, 18, '닭가슴살 200g, 현미밥 200g, 아보카도 반 개', 8),
  ('m-g3', '소고기 스테이크 세트', 'gain', '저녁', 700, 50, 55, 30, '소고기 스테이크 200g, 구운 감자 200g, 아스파라거스', 9),
  ('m-g4', '프로틴 쉐이크', 'gain', '간식', 300, 30, 30, 5, '유청단백 1스쿱 + 오트밀 40g + 바나나 1개 믹스', 10),
  ('m-g5', '계란밥 + 닭가슴살', 'gain', '아침', 520, 65, 28, 14, '현미밥 200g + 계란 3개 스크램블 + 닭가슴살 100g', 11),
  ('m-g6', '참치 샐러드 볼', 'gain', '저녁', 600, 55, 45, 22, '참치캔 1개 + 현미 150g + 아보카도 + 채소', 12),
  ('m-b1', '오트밀 + 바나나', 'balance', '아침', 320, 55, 10, 7, '오트밀 50g + 바나나 1개 + 호두 10g', 13),
  ('m-b2', '현미 도시락', 'balance', '점심', 520, 65, 28, 15, '현미밥 150g, 불고기 100g, 계란프라이, 채소 3가지', 14),
  ('m-b3', '두부 스테이크', 'balance', '저녁', 480, 40, 30, 20, '두부 200g 구이, 버섯볶음, 현미밥 100g', 15),
  ('m-b4', '견과류 믹스', 'balance', '간식', 180, 12, 6, 14, '호두·아몬드·캐슈 혼합 한 줌(30g)', 16),
  ('m-b5', '연어 덮밥', 'balance', '점심', 550, 60, 30, 18, '현미밥 150g + 연어 120g + 간장 소스 + 깻잎', 17),
  ('m-b6', '닭죽 + 계란', 'balance', '아침', 300, 45, 18, 6, '닭죽 한 그릇 + 계란 1개 + 김 가루', 18),
  ('m-q1', '편의점 닭가슴살 도시락', 'quick', '점심', 350, 30, 35, 8, '편의점 닭가슴살 1팩 + 현미밥 + 야채스프', 19),
  ('m-q2', '계란 삼明治', 'quick', '아침', 300, 30, 20, 10, '통밀빵 2장 + 계란 2개 + 양상추, 5분 조리', 20),
  ('m-q3', '참치 김밥 2줄', 'quick', '점심', 450, 60, 20, 12, '편의점 참치 김밥 2줄 + 삶은 계란 1개', 21),
  ('m-q4', '바나나 + 우유 + 그래놀라', 'quick', '간식', 280, 45, 12, 6, '바나나 1개 + 우유 200ml + 그래놀라 30g', 22),
  ('m-q5', '두유 + 식빵 잼', 'quick', '아침', 250, 40, 10, 5, '두유 1팩 + 식빵 2장 + 딸기잼, 2분 준비', 23),
  ('m-q6', '샐러드 키트 + 닭가슴살', 'quick', '저녁', 320, 22, 30, 10, '편의점 샐러드 키트 + 닭가슴살 소시지 1개', 24),
  ('m-v1', '두부 스크램블', 'vegan', '아침', 250, 18, 20, 12, '두부 150g 으깨어 볶기 + 버섯·파프리카·강황', 25),
  ('m-v2', '렌틸콩 커리', 'vegan', '점심', 480, 70, 22, 10, '렌틸콩 100g + 코코넛 밀크 + 양파·당근, 현미밥과 함께', 26),
  ('m-v3', '콩고기 볶음밥', 'vegan', '저녁', 450, 60, 25, 12, '콩고기 100g + 현미밥 150g + 야채 볶음', 27),
  ('m-v4', '아보카도 토스트', 'vegan', '아침', 320, 35, 8, 18, '통밀빵 + 아보카도 반 개 + 방울토마토', 28),
  ('m-v5', '퀴노아 샐러드', 'vegan', '점심', 380, 50, 14, 14, '퀴노아 100g + 병아리콩 + 오이·파프리카·레몬드레싱', 29),
  ('m-v6', '견과 스무디', 'vegan', '간식', 220, 28, 8, 10, '아몬드 20g + 바나나 1개 + 두유 200ml 블렌딩', 30)
ON CONFLICT (id) DO NOTHING;
