import { asset, partners } from '@shared/content'

export const PartnersGrid = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-center items-center">
      {partners.map((partner) => (
        // 흰색 로고(MongoDB 등)가 있어 섹션 테마와 관계없이 어두운 칸으로 둡니다.
        <div
          key={partner.id}
          className="h-16 flex items-center justify-center bg-mdb-slate rounded-lg font-medium text-sm px-4"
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
