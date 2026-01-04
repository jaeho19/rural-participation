import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  CheckCircle, XCircle, AlertTriangle, ArrowRight, Layers, Palette,
  Users, Clock, Target, Smartphone,
  MessageCircle, MapPin, Award, Zap, Heart, ChevronDown, ChevronUp
} from 'lucide-react'

// Collapsible Section Component
function CollapsibleSection({ title, children, defaultOpen = false }: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  return (
    <div className="border border-stone-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between bg-stone-50 hover:bg-stone-100 transition-colors text-left"
      >
        <span className="font-medium text-stone-800">{title}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 text-stone-500" /> : <ChevronDown className="w-4 h-4 text-stone-500" />}
      </button>
      {isOpen && <div className="p-4 bg-white">{children}</div>}
    </div>
  )
}

// Priority Badge Component
function PriorityBadge({ level }: { level: 'high' | 'medium' | 'low' }) {
  const styles = {
    high: 'bg-red-100 text-red-800 border-red-200',
    medium: 'bg-amber-100 text-amber-800 border-amber-200',
    low: 'bg-green-100 text-green-800 border-green-200'
  }
  const labels = { high: '높음', medium: '중간', low: '낮음' }
  return <Badge variant="outline" className={styles[level]}>{labels[level]}</Badge>
}

// Section Analysis Card
function SectionCard({
  title,
  status,
  issues,
  improvements,
  priority
}: {
  title: string;
  status: 'good' | 'warning' | 'bad';
  issues: string[];
  improvements: string[];
  priority: 'high' | 'medium' | 'low';
}) {
  const statusIcon = {
    good: <CheckCircle className="w-5 h-5 text-green-600" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    bad: <XCircle className="w-5 h-5 text-red-500" />
  }

  return (
    <Card className="border-l-4 border-l-[#b4988d]">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {statusIcon[status]}
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
          <PriorityBadge level={priority} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {issues.length > 0 && (
          <div>
            <p className="text-sm font-medium text-stone-600 mb-2">현재 문제점</p>
            <ul className="space-y-1">
              {issues.map((issue, i) => (
                <li key={i} className="text-sm text-stone-700 flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">•</span>
                  {issue}
                </li>
              ))}
            </ul>
          </div>
        )}
        {improvements.length > 0 && (
          <div>
            <p className="text-sm font-medium text-stone-600 mb-2">개선안</p>
            <ul className="space-y-1">
              {improvements.map((imp, i) => (
                <li key={i} className="text-sm text-stone-700 flex items-start gap-2">
                  <span className="text-green-500 mt-0.5">→</span>
                  {imp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6d4e42] to-[#8b6f61] text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="font-serif text-xl">LIV</span>
            </div>
            <Badge className="bg-white/20 text-white border-0">UX/UI Analysis Report</Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">리브성형외과 홈페이지 종합 분석</h1>
          <p className="text-white/80 text-sm md:text-base">컴포넌트 구조 · UI 디자인 · UX 사용자 여정</p>
        </div>
      </div>

      {/* Context Banner */}
      <div className="bg-[#b4988d]/10 border-b border-[#b4988d]/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#6d4e42]" />
              <span className="text-stone-600">전환율 최대화</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#6d4e42]" />
              <span className="text-stone-600">모바일 퍼스트</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#6d4e42]" />
              <span className="text-stone-600">3~5초 신뢰 전달</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#6d4e42]" />
              <span className="text-stone-600">프리미엄 포지셔닝</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Executive Summary */}
        <Card className="mb-8 border-2 border-[#b4988d]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#b4988d]" />
              핵심 요약 (Executive Summary)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-700 mb-1">70%</div>
                <p className="text-sm text-green-600">컴포넌트 구조</p>
                <p className="text-xs text-stone-500 mt-1">재사용성 양호, 일부 개선 필요</p>
              </div>
              <div className="text-center p-4 bg-amber-50 rounded-lg">
                <div className="text-3xl font-bold text-amber-700 mb-1">55%</div>
                <p className="text-sm text-amber-600">UI 일관성</p>
                <p className="text-xs text-stone-500 mt-1">카드 디자인 통일 필요</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-700 mb-1">45%</div>
                <p className="text-sm text-red-600">전환 최적화</p>
                <p className="text-xs text-stone-500 mt-1">CTA 배치 및 신뢰요소 개선 필요</p>
              </div>
            </div>
            <Separator className="my-6" />
            <div>
              <p className="font-medium text-stone-800 mb-3">최우선 개선 과제 (Top 3)</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                  <span className="w-6 h-6 rounded-full bg-red-500 text-white text-sm flex items-center justify-center">1</span>
                  <span className="text-sm text-stone-700">히어로 직후 "3초 신뢰 블록" 추가 (공식 인증 + 대표원장 + 위치)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-sm flex items-center justify-center">2</span>
                  <span className="text-sm text-stone-700">모든 카드 컴포넌트 썸네일 비율 4:3으로 통일</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-sm flex items-center justify-center">3</span>
                  <span className="text-sm text-stone-700">모바일 플로팅 CTA "카톡 상담" 버튼 상시 노출</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Tabs */}
        <Tabs defaultValue="components" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-stone-100">
            <TabsTrigger value="components" className="flex items-center gap-2 py-3 data-[state=active]:bg-white">
              <Layers className="w-4 h-4" />
              <span className="hidden md:inline">컴포넌트 구조</span>
              <span className="md:hidden">구조</span>
            </TabsTrigger>
            <TabsTrigger value="ui" className="flex items-center gap-2 py-3 data-[state=active]:bg-white">
              <Palette className="w-4 h-4" />
              <span className="hidden md:inline">UI 디자인</span>
              <span className="md:hidden">UI</span>
            </TabsTrigger>
            <TabsTrigger value="ux" className="flex items-center gap-2 py-3 data-[state=active]:bg-white">
              <Users className="w-4 h-4" />
              <span className="hidden md:inline">UX 여정</span>
              <span className="md:hidden">UX</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Component Structure */}
          <TabsContent value="components" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>현재 섹션 구조 맵</CardTitle>
                <CardDescription>홈페이지 전체 플로우와 컴포넌트 분리 현황</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Hero', 'TrustBadges', 'Equipment', 'Signature', 'CoreValues', 'Doctor', 'Blog', 'Location', 'Footer'].map((section, i) => (
                    <div key={section} className="flex items-center">
                      <Badge variant="outline" className="bg-[#b4988d]/10 border-[#b4988d]/30">{section}</Badge>
                      {i < 8 && <ArrowRight className="w-4 h-4 mx-1 text-stone-400" />}
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <CollapsibleSection title="권장 컴포넌트 구조" defaultOpen={true}>
                    <div className="space-y-4 text-sm">
                      <div className="p-3 bg-stone-50 rounded-lg font-mono text-xs overflow-x-auto">
                        <pre>{`components/
├── layout/
│   ├── Header.tsx          # 네비게이션 (현재 OK)
│   ├── Footer.tsx          # 푸터 (현재 OK)
│   └── FloatingCTA.tsx     # 플로팅 버튼 (신규 필요)
├── sections/
│   ├── Hero.tsx            # 히어로 (현재 OK)
│   ├── TrustBlock.tsx      # 3초 신뢰 블록 (신규 권장)
│   ├── TrustBadges.tsx     # 인증 배지 (현재 OK)
│   ├── EquipmentCarousel/  # 장비 캐러셀 (리팩토링 권장)
│   │   ├── index.tsx
│   │   └── EquipmentCard.tsx
│   ├── SignaturePrograms/  # 시그니처 (리팩토링 권장)
│   │   ├── index.tsx
│   │   └── ProgramCard.tsx
│   ├── CoreValues.tsx      # 핵심가치 (현재 OK)
│   ├── DoctorProfile.tsx   # 의료진 (확장성 개선 필요)
│   ├── BlogTeaser.tsx      # 블로그 (현재 OK)
│   └── LocationMap.tsx     # 위치 (현재 OK)
├── ui/                     # 공통 UI (현재 OK)
│   ├── Button.tsx
│   ├── Card.tsx
│   └── ...
└── cards/                  # 재사용 카드 (신규 권장)
    ├── TreatmentCard.tsx   # 통일된 시술 카드
    ├── EquipmentCard.tsx   # 장비 카드
    └── BlogCard.tsx        # 블로그 카드`}</pre>
                      </div>
                    </div>
                  </CollapsibleSection>

                  <CollapsibleSection title="Props 인터페이스 권장안">
                    <div className="space-y-4 text-sm">
                      <div className="p-3 bg-stone-50 rounded-lg font-mono text-xs overflow-x-auto">
                        <pre>{`// 통일된 카드 인터페이스
interface BaseCardProps {
  thumbnail: {
    src: string;
    alt: string;
    aspectRatio: '4:3' | '16:9' | '1:1';
  };
  title: string;
  subtitle?: string;
  description?: string;
  badge?: {
    text: string;
    variant: 'primary' | 'secondary' | 'accent';
  };
  cta?: {
    label: string;
    href: string;
    variant: 'link' | 'button';
  };
  metadata?: {
    icon: ReactNode;
    text: string;
  }[];
}

// 섹션 래퍼 인터페이스
interface SectionProps {
  id: string;
  title?: {
    english: string;  // "Signature Program"
    korean: string;   // "시그니처 프로그램"
  };
  subtitle?: string;
  background?: 'white' | 'gray' | 'gradient';
  children: ReactNode;
}`}</pre>
                      </div>
                    </div>
                  </CollapsibleSection>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              <SectionCard
                title="Hero 섹션"
                status="good"
                priority="low"
                issues={[]}
                improvements={[
                  '히어로 텍스트 슬라이드 대신 고정 메시지 권장',
                  '"수술 없는 프리미엄 안티에이징" 키 메시지 강조'
                ]}
              />
              <SectionCard
                title="TrustBadges (공식 인증)"
                status="warning"
                priority="high"
                issues={[
                  '히어로 바로 아래가 아닌 Equipment 다음에 위치',
                  '3~5초 내 신뢰 전달 목표 미달성'
                ]}
                improvements={[
                  '히어로 직후로 이동 (최우선)',
                  '대표원장 + 위치 정보와 통합하여 "3초 신뢰 블록" 구성'
                ]}
              />
              <SectionCard
                title="Equipment Carousel"
                status="good"
                priority="low"
                issues={[
                  '자동 슬라이드 속도 체감상 양호'
                ]}
                improvements={[
                  'EquipmentCard 컴포넌트 분리로 재사용성 향상'
                ]}
              />
              <SectionCard
                title="Signature Programs"
                status="warning"
                priority="medium"
                issues={[
                  '4개 프로그램 카드 썸네일 비율 불일치',
                  '각 카드별 CTA 없음'
                ]}
                improvements={[
                  '썸네일 4:3 비율 통일',
                  '"자세히 보기" 링크 추가'
                ]}
              />
            </div>
          </TabsContent>

          {/* Tab 2: UI Design */}
          <TabsContent value="ui" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>디자인 시스템 현황</CardTitle>
                <CardDescription>컬러, 타이포그래피, 카드 스타일 분석</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Color Palette */}
                <div className="mb-8">
                  <h4 className="font-medium text-stone-800 mb-3">컬러 팔레트</h4>
                  <div className="flex flex-wrap gap-3">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-lg bg-[#b4988d] mb-1 shadow-sm"></div>
                      <p className="text-xs text-stone-600">Primary</p>
                      <p className="text-xs text-stone-400">#b4988d</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-lg bg-[#6d4e42] mb-1 shadow-sm"></div>
                      <p className="text-xs text-stone-600">Secondary</p>
                      <p className="text-xs text-stone-400">#6d4e42</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-lg bg-[#f6f6f6] border mb-1"></div>
                      <p className="text-xs text-stone-600">Background</p>
                      <p className="text-xs text-stone-400">#f6f6f6</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-lg bg-[#575756] mb-1 shadow-sm"></div>
                      <p className="text-xs text-stone-600">Text</p>
                      <p className="text-xs text-stone-400">#575756</p>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-green-50 rounded-lg text-sm text-green-800">
                    <CheckCircle className="w-4 h-4 inline mr-2" />
                    컬러 팔레트 적용은 전반적으로 일관성 있음. 프리미엄 톤 유지 중.
                  </div>
                </div>

                {/* Typography */}
                <div className="mb-8">
                  <h4 className="font-medium text-stone-800 mb-3">타이포그래피 계층</h4>
                  <div className="space-y-2 p-4 bg-stone-50 rounded-lg">
                    <p className="text-4xl font-serif text-[#6d4e42]">Display - Cormorant</p>
                    <p className="text-2xl font-bold text-[#6d4e42]">H1 - Pretendard Bold</p>
                    <p className="text-xl text-[#6d4e42]">H2 - Pretendard Medium</p>
                    <p className="text-base text-[#575756]">Body - Pretendard Regular</p>
                    <p className="text-sm text-[#8a8a8a]">Small - Pretendard Light</p>
                  </div>
                  <div className="mt-3 p-3 bg-amber-50 rounded-lg text-sm text-amber-800">
                    <AlertTriangle className="w-4 h-4 inline mr-2" />
                    영문 제목(Cormorant)과 한글 본문(Pretendard) 조합은 좋으나, 일부 섹션에서 계층 혼란 발생
                  </div>
                </div>

                {/* Card Design */}
                <div>
                  <h4 className="font-medium text-stone-800 mb-3">카드 디자인 불일치 현황</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-stone-200">
                          <th className="text-left py-2 px-3 text-stone-600">카드 유형</th>
                          <th className="text-left py-2 px-3 text-stone-600">썸네일 비율</th>
                          <th className="text-left py-2 px-3 text-stone-600">라운딩</th>
                          <th className="text-left py-2 px-3 text-stone-600">CTA</th>
                          <th className="text-left py-2 px-3 text-stone-600">상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-stone-100">
                          <td className="py-2 px-3">Equipment</td>
                          <td className="py-2 px-3">4:3</td>
                          <td className="py-2 px-3">2xl</td>
                          <td className="py-2 px-3">없음</td>
                          <td className="py-2 px-3"><Badge className="bg-green-100 text-green-800">양호</Badge></td>
                        </tr>
                        <tr className="border-b border-stone-100">
                          <td className="py-2 px-3">Signature</td>
                          <td className="py-2 px-3">혼합 (영상/이미지)</td>
                          <td className="py-2 px-3">3xl</td>
                          <td className="py-2 px-3">없음</td>
                          <td className="py-2 px-3"><Badge className="bg-amber-100 text-amber-800">개선 필요</Badge></td>
                        </tr>
                        <tr className="border-b border-stone-100">
                          <td className="py-2 px-3">Treatment</td>
                          <td className="py-2 px-3">4:3</td>
                          <td className="py-2 px-3">xl</td>
                          <td className="py-2 px-3">링크</td>
                          <td className="py-2 px-3"><Badge className="bg-green-100 text-green-800">양호</Badge></td>
                        </tr>
                        <tr className="border-b border-stone-100">
                          <td className="py-2 px-3">Blog</td>
                          <td className="py-2 px-3">16:9</td>
                          <td className="py-2 px-3">lg</td>
                          <td className="py-2 px-3">없음</td>
                          <td className="py-2 px-3"><Badge className="bg-amber-100 text-amber-800">개선 필요</Badge></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Before/After */}
            <Card>
              <CardHeader>
                <CardTitle>카드 디자인 통일안</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Before */}
                  <div>
                    <Badge variant="outline" className="mb-3 bg-red-50 text-red-700 border-red-200">Before</Badge>
                    <div className="space-y-3">
                      <div className="p-4 border border-dashed border-stone-300 rounded-lg">
                        <div className="aspect-video bg-stone-200 rounded-xl mb-3"></div>
                        <p className="font-medium">시그니처 카드 A</p>
                        <p className="text-sm text-stone-500">aspect-video (16:9)</p>
                      </div>
                      <div className="p-4 border border-dashed border-stone-300 rounded-lg">
                        <div className="aspect-square bg-stone-200 rounded-3xl mb-3"></div>
                        <p className="font-medium">시그니처 카드 B</p>
                        <p className="text-sm text-stone-500">aspect-square + rounded-3xl</p>
                      </div>
                    </div>
                    <p className="text-xs text-red-600 mt-2">비율, 라운딩 불일치</p>
                  </div>

                  {/* After */}
                  <div>
                    <Badge variant="outline" className="mb-3 bg-green-50 text-green-700 border-green-200">After (권장)</Badge>
                    <div className="space-y-3">
                      <div className="p-4 border-2 border-[#b4988d]/30 rounded-lg bg-white">
                        <div className="aspect-[4/3] bg-gradient-to-br from-[#b4988d]/20 to-[#6d4e42]/20 rounded-2xl mb-3"></div>
                        <p className="font-medium text-[#6d4e42]">통일 카드 A</p>
                        <p className="text-sm text-stone-500">Anti-Gravity Lifting</p>
                        <p className="text-xs text-[#b4988d] mt-2">자세히 보기 →</p>
                      </div>
                      <div className="p-4 border-2 border-[#b4988d]/30 rounded-lg bg-white">
                        <div className="aspect-[4/3] bg-gradient-to-br from-[#b4988d]/20 to-[#6d4e42]/20 rounded-2xl mb-3"></div>
                        <p className="font-medium text-[#6d4e42]">통일 카드 B</p>
                        <p className="text-sm text-stone-500">V-Line Care</p>
                        <p className="text-xs text-[#b4988d] mt-2">자세히 보기 →</p>
                      </div>
                    </div>
                    <p className="text-xs text-green-600 mt-2">4:3 비율, rounded-2xl, CTA 링크 통일</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: UX Journey */}
          <TabsContent value="ux" className="space-y-6">
            {/* User Journey Map */}
            <Card>
              <CardHeader>
                <CardTitle>사용자 여정 맵</CardTitle>
                <CardDescription>"시술 결정 → 신뢰 확인 → 상담 예약" 흐름 분석</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Journey Steps */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">1</span>
                        <span className="font-medium text-red-800">인지</span>
                      </div>
                      <p className="text-sm text-stone-600 mb-2">히어로 영상 + 슬라이드 텍스트</p>
                      <div className="text-xs text-red-600">
                        <XCircle className="w-3 h-3 inline mr-1" />
                        "무엇을 하는 곳인지" 즉각 파악 어려움
                      </div>
                    </div>

                    <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center">2</span>
                        <span className="font-medium text-amber-800">신뢰 형성</span>
                      </div>
                      <p className="text-sm text-stone-600 mb-2">공식 인증 배지 확인</p>
                      <div className="text-xs text-amber-600">
                        <AlertTriangle className="w-3 h-3 inline mr-1" />
                        스크롤 후에야 인증 정보 노출
                      </div>
                    </div>

                    <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center">3</span>
                        <span className="font-medium text-amber-800">탐색</span>
                      </div>
                      <p className="text-sm text-stone-600 mb-2">시그니처/시술 정보 확인</p>
                      <div className="text-xs text-amber-600">
                        <AlertTriangle className="w-3 h-3 inline mr-1" />
                        카드별 CTA 없어 이탈 가능성
                      </div>
                    </div>

                    <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">4</span>
                        <span className="font-medium text-red-800">전환</span>
                      </div>
                      <p className="text-sm text-stone-600 mb-2">상담 예약 / 카톡 상담</p>
                      <div className="text-xs text-red-600">
                        <XCircle className="w-3 h-3 inline mr-1" />
                        모바일에서 CTA 접근성 낮음
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3-Second Trust Block */}
            <Card className="border-2 border-green-500">
              <CardHeader className="bg-green-50">
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <Zap className="w-5 h-5" />
                  핵심 개선안: 3초 신뢰 블록
                </CardTitle>
                <CardDescription>히어로 직후 배치 권장</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="p-6 bg-white border-2 border-dashed border-green-300 rounded-xl">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4">
                      <Award className="w-8 h-8 mx-auto mb-2 text-[#b4988d]" />
                      <p className="font-medium text-[#6d4e42] text-sm">공식 인증</p>
                      <p className="text-xs text-stone-500">울쎄라 · 써마지</p>
                    </div>
                    <div className="p-4 border-x border-stone-200">
                      <Heart className="w-8 h-8 mx-auto mb-2 text-[#b4988d]" />
                      <p className="font-medium text-[#6d4e42] text-sm">김수영 대표원장</p>
                      <p className="text-xs text-stone-500">성형외과 전문의</p>
                    </div>
                    <div className="p-4">
                      <MapPin className="w-8 h-8 mx-auto mb-2 text-[#b4988d]" />
                      <p className="font-medium text-[#6d4e42] text-sm">신사역 1번출구</p>
                      <p className="text-xs text-stone-500">도보 1분</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-stone-100 flex justify-center gap-3">
                    <button className="px-6 py-2.5 bg-[#b4988d] text-white rounded-lg text-sm font-medium hover:bg-[#a08779] transition-colors">
                      상담 예약
                    </button>
                    <button className="px-6 py-2.5 bg-[#FAE100] text-[#3C1E1E] rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-[#E5CC00] transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      카톡 상담
                    </button>
                  </div>
                </div>
                <p className="text-sm text-green-700 mt-4 text-center">
                  3~5초 내 핵심 신뢰 요소 + CTA 동시 노출
                </p>
              </CardContent>
            </Card>

            {/* Mobile UX */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  모바일 UX 개선안
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Badge variant="outline" className="mb-3 bg-red-50 text-red-700 border-red-200">현재 문제점</Badge>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                        <span>플로팅 CTA가 카톡 아이콘만 있어 눈에 띄지 않음</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                        <span>히어로에서 스크롤해야 첫 번째 콘텐츠 보임</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                        <span>시그니처 카드 터치 영역이 좁음 (44px 미달)</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-3 bg-green-50 text-green-700 border-green-200">개선안</Badge>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span>플로팅 버튼을 "카톡 상담" 텍스트 포함 형태로 변경</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span>히어로 높이 85vh 유지, 아래 콘텐츠 일부 노출 (현재 OK)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span>모든 터치 타겟 최소 44x44px 보장</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Copy Improvements */}
            <Card>
              <CardHeader>
                <CardTitle>카피라이팅 개선안</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4 p-4 bg-stone-50 rounded-lg">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">Before (히어로)</p>
                      <p className="text-lg font-serif text-stone-400 line-through">"Private Space"</p>
                    </div>
                    <div>
                      <p className="text-xs text-green-600 mb-1">After (권장)</p>
                      <p className="text-lg font-serif text-[#6d4e42]">"수술 없이 되찾는 자연스러운 젊음"</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 p-4 bg-stone-50 rounded-lg">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">Before (서브타이틀)</p>
                      <p className="text-sm text-stone-400 line-through">"프라이빗 공간을 위한 프리미엄 케어"</p>
                    </div>
                    <div>
                      <p className="text-xs text-green-600 mb-1">After (권장)</p>
                      <p className="text-sm text-[#6d4e42]">"울쎄라 · 써마지 공식 인증 | 신사역 1분"</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 p-4 bg-stone-50 rounded-lg">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">Before (CTA)</p>
                      <p className="text-sm text-stone-400 line-through">"상담예약"</p>
                    </div>
                    <div>
                      <p className="text-xs text-green-600 mb-1">After (권장)</p>
                      <p className="text-sm text-[#6d4e42]">"무료 상담 예약하기"</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Items */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>실행 계획 (Action Items)</CardTitle>
            <CardDescription>우선순위별 개선 작업 목록</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-red-700 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Phase 1: 즉시 (1~2일)
                </h4>
                <ul className="space-y-2 ml-4 text-sm">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>히어로 직후 "3초 신뢰 블록" 섹션 추가</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>모바일 플로팅 CTA "카톡 상담" 버튼으로 변경</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>히어로 메인 카피 변경</span>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium text-amber-700 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  Phase 2: 단기 (1주)
                </h4>
                <ul className="space-y-2 ml-4 text-sm">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>BaseCard 컴포넌트 생성 (4:3 비율, rounded-2xl 통일)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>시그니처 프로그램 카드에 "자세히 보기" CTA 추가</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>섹션 타이틀 영문/한글 계층 통일</span>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Phase 3: 중기 (2~4주)
                </h4>
                <ul className="space-y-2 ml-4 text-sm">
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>컴포넌트 디렉토리 구조 리팩토링</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>A/B 테스트: 히어로 영상 vs 정적 이미지</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" readOnly />
                    <span>전환 추적 설정 (GA4, 네이버 애널리틱스)</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-stone-500">
          <p>LIV Plastic Surgery Homepage UX/UI Analysis Report</p>
          <p className="text-xs mt-1">Generated by Claude Code</p>
        </div>
      </div>
    </div>
  )
}

export default App
