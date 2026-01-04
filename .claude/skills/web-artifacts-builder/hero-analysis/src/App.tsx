import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, AlertCircle, ArrowDown } from 'lucide-react'

function App() {
  const [activeOption, setActiveOption] = useState<'current' | 'option1' | 'option2'>('current')

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-slate-900">LIV 성형외과 히어로 섹션 UX 분석</h1>
          <p className="text-sm text-slate-500 mt-1">텍스트 필요성 & 영상 크기 검토</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Analysis Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* 텍스트 분석 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                텍스트 유지 권장
              </CardTitle>
              <CardDescription>병원 웹사이트 히어로 텍스트의 역할</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">신뢰</Badge>
                <p className="text-sm text-slate-600">"공식 인증 병원" → 전문성과 신뢰 전달</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">차별화</Badge>
                <p className="text-sm text-slate-600">"Premium Lifting" → 고급 브랜드 포지셔닝</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">SEO</Badge>
                <p className="text-sm text-slate-600">핵심 키워드 노출로 검색 최적화</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">CTA</Badge>
                <p className="text-sm text-slate-600">상담 버튼으로 전환 유도</p>
              </div>
            </CardContent>
          </Card>

          {/* 영상 크기 분석 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                영상 크기 조정 제안
              </CardTitle>
              <CardDescription>100vh → 85-90vh 권장</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <Badge variant="destructive" className="shrink-0">문제</Badge>
                <p className="text-sm text-slate-600">100vh: 모바일에서 스크롤 유도 부족</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge className="shrink-0 bg-green-500">해결</Badge>
                <p className="text-sm text-slate-600">85-90vh: 다음 콘텐츠 일부 노출로 스크롤 유도</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">트렌드</Badge>
                <p className="text-sm text-slate-600">프리미엄 병원들: 80-90vh 사용 추세</p>
              </div>
              <div className="flex items-start gap-2">
                <Badge variant="outline" className="shrink-0">예외</Badge>
                <p className="text-sm text-slate-600">영상 자체가 콘텐츠면 100vh 유지</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visual Comparison */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>시각적 비교</CardTitle>
            <CardDescription>각 옵션을 클릭하여 비교해보세요</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="current" className="w-full" onValueChange={(v) => setActiveOption(v as any)}>
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="current">현재 (100vh + 텍스트)</TabsTrigger>
                <TabsTrigger value="option1">제안 A (85vh + 텍스트)</TabsTrigger>
                <TabsTrigger value="option2">제안 B (텍스트 최소화)</TabsTrigger>
              </TabsList>

              {/* 현재 */}
              <TabsContent value="current">
                <div className="relative bg-slate-900 rounded-lg overflow-hidden" style={{ height: '500px' }}>
                  {/* Simulated Video */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-900/60 via-stone-800/70 to-stone-900/80" />
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop"
                    alt="Clinic interior"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-stone-900/70" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
                    <h1 className="font-serif text-4xl md:text-5xl mb-4 drop-shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
                      Premium Lifting
                    </h1>
                    <p className="text-lg md:text-xl opacity-90 mb-8 drop-shadow-md">
                      울쎄라 & 써마지 공식 인증 병원
                    </p>
                    <button className="px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-lg text-white font-medium transition-all">
                      상담예약
                    </button>
                  </div>

                  {/* Scroll Indicator */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 flex flex-col items-center gap-2">
                    <span className="text-xs tracking-widest uppercase">Scroll</span>
                    <ArrowDown className="w-5 h-5 animate-bounce" />
                  </div>

                  {/* 100vh indicator */}
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded text-white text-sm">
                    100vh (전체 화면)
                  </div>
                </div>
                <div className="mt-4 p-4 bg-slate-100 rounded-lg">
                  <p className="text-sm text-slate-600">
                    <strong>현재 상태:</strong> 전체 화면 영상 + 중앙 텍스트. 임팩트는 있지만 모바일에서 스크롤 힌트 부족.
                  </p>
                </div>
              </TabsContent>

              {/* Option A: 85vh + 텍스트 유지 */}
              <TabsContent value="option1">
                <div className="space-y-0">
                  <div className="relative bg-slate-900 rounded-t-lg overflow-hidden" style={{ height: '425px' }}>
                    {/* Simulated Video */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/60 via-stone-800/70 to-stone-900/80" />
                    <img
                      src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop"
                      alt="Clinic interior"
                      className="absolute inset-0 w-full h-full object-cover opacity-60"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-stone-900/70" />

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
                      <h1 className="font-serif text-4xl md:text-5xl mb-4 drop-shadow-lg" style={{ fontFamily: 'Georgia, serif' }}>
                        Premium Lifting
                      </h1>
                      <p className="text-lg md:text-xl opacity-90 mb-8 drop-shadow-md">
                        울쎄라 & 써마지 공식 인증 병원
                      </p>
                      <button className="px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-lg text-white font-medium transition-all">
                        상담예약
                      </button>
                    </div>

                    {/* 85vh indicator */}
                    <div className="absolute top-4 right-4 bg-green-500/80 backdrop-blur-sm px-3 py-1 rounded text-white text-sm">
                      85vh (권장)
                    </div>
                  </div>

                  {/* Next Section Preview */}
                  <div className="bg-white rounded-b-lg p-6 border-t-4 border-amber-600/30">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                        <span className="text-amber-800 font-serif text-xl">LIV</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-900">프리미엄 안티에이징 클리닉</h3>
                        <p className="text-sm text-slate-500">신사역 도보 1분 · 자연스러운 아름다움</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>권장:</strong> 85vh로 줄여서 다음 섹션 일부 노출 → 자연스러운 스크롤 유도. 텍스트는 그대로 유지하여 브랜드 메시지 전달.
                  </p>
                </div>
              </TabsContent>

              {/* Option B: 텍스트 최소화 */}
              <TabsContent value="option2">
                <div className="relative bg-slate-900 rounded-lg overflow-hidden" style={{ height: '500px' }}>
                  {/* Simulated Video */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-900/60 via-stone-800/70 to-stone-900/80" />
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=800&fit=crop"
                    alt="Clinic interior"
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                  />

                  {/* Lighter Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

                  {/* Minimal Content - Bottom Left */}
                  <div className="absolute bottom-12 left-8 z-10">
                    <div className="bg-black/30 backdrop-blur-sm rounded-lg px-6 py-4">
                      <h1 className="font-serif text-2xl text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                        LIV Plastic Surgery
                      </h1>
                      <p className="text-white/80 text-sm">
                        프리미엄 안티에이징 클리닉
                      </p>
                    </div>
                  </div>

                  {/* CTA - Bottom Right */}
                  <div className="absolute bottom-12 right-8 z-10">
                    <button className="px-6 py-3 bg-amber-700 hover:bg-amber-800 rounded-lg text-white font-medium transition-all">
                      상담예약
                    </button>
                  </div>

                  {/* Indicator */}
                  <div className="absolute top-4 right-4 bg-amber-500/80 backdrop-blur-sm px-3 py-1 rounded text-white text-sm">
                    텍스트 최소화
                  </div>
                </div>
                <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-amber-800">
                    <strong>대안:</strong> 영상 자체가 메시지를 전달하는 경우. 단, 신뢰 요소("공식 인증") 삭제로 전환율 저하 우려. 병원 웹사이트에서는 비권장.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Final Recommendation */}
        <Card className="border-2 border-green-500">
          <CardHeader className="bg-green-50">
            <CardTitle className="flex items-center gap-2 text-green-800">
              <CheckCircle className="w-6 h-6" />
              최종 권장사항
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">텍스트</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <strong>유지</strong> - 브랜드 메시지 전달에 필수
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    "공식 인증 병원" → 신뢰 요소 유지
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    슬라이드 애니메이션으로 다양한 메시지 노출
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">영상 크기</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                    <strong>85-90vh로 조정</strong> 권장
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    다음 섹션 일부 노출 → 스크롤 유도
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    모바일 UX 개선
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-100 rounded-lg">
              <p className="text-sm text-slate-700">
                <strong>코드 수정:</strong> <code className="bg-slate-200 px-2 py-1 rounded">h-screen</code> → <code className="bg-slate-200 px-2 py-1 rounded">h-[85vh]</code> 또는 <code className="bg-slate-200 px-2 py-1 rounded">h-[90vh]</code>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
