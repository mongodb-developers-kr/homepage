import { asset, partners } from '@shared/content'

export const PartnersGrid = () => {
  return (
    // 파트너 수가 한 줄을 다 채우지 못해도 가운데에 모이도록 flex-wrap 을 씁니다.
    <div className="flex flex-wrap justify-center gap-4">
      {partners.map((partner) => (
        // 흰색 로고(MongoDB 등)가 있어 섹션 테마와 관계없이 어두운 칸으로 둡니다.
        <div
          key={partner.id}
          className="h-16 basis-[calc(50%-0.5rem)] md:basis-48 flex items-center justify-center bg-mdb-slate rounded-lg font-medium text-sm px-4"
        >
          <img
            src={asset(partner.logo)}
            alt={partner.name}
            loading="lazy"
            className="w-full h-full object-contain max-w-32 max-h-16"
          />
        </div>
      ))}
    </div>
  )
}
